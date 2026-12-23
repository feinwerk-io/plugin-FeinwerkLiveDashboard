/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
import { SnapshotAnswer } from './types';

/**
 * One poller per website and live view, shared by every board and widget on the page: it asks when
 * the server says (nextPollSeconds), sends the version of its last answer so an unchanged snapshot
 * comes back as "not modified", pauses while the page is hidden and backs off after errors (10 s,
 * doubling, at most 5 minutes). A request without an answer after a minute is given up and counts
 * as an error: Matomo's AjaxHelper never settles its promise when the browser cancels a request or
 * the connection drops (status 0), and the board would wait for it forever. Numbers on the screen
 * are not called live that long: after 15 seconds without an answer the state says error while the
 * request stays open. Everything that touches the browser comes in through PollerDeps, so the logic
 * is tested without one.
 */

/** A request for the snapshot that the poller can give up. */
export interface SnapshotRequest {
  answer: Promise<SnapshotAnswer>;
  /** cancels the request in the browser; its promise may then never settle */
  abort(): void;
}

export interface PollerDeps {
  /** asks for the snapshot; since: the version of the last answer, '' for a full one */
  fetch(since: string): SnapshotRequest;
  setTimer(fn: () => void, ms: number): unknown;
  clearTimer(handle: unknown): void;
  isHidden(): boolean;
  /** registers a listener for "the page became visible"; returns its remover */
  onVisible(fn: () => void): () => void;
  /**
   * registers listeners for "the browser is online again" and "the browser went offline";
   * returns their remover
   */
  onConnection(online: () => void, offline: () => void): () => void;
  /** milliseconds, for nextAt */
  clock(): number;
}

export interface PollerState {
  data: SnapshotAnswer | null;
  /** no numbers come: a request failed, or the open one is late */
  error: boolean;
  loading: boolean;
  /** clock() when the next request is due, 0 when none is scheduled */
  nextAt: number;
}

export interface Poller {
  subscribe(listener: (state: PollerState) => void): () => void;
  refresh(): void;
  active(): boolean;
}

export const FIRST_BACKOFF_MS = 10000;
export const MAX_BACKOFF_MS = 300000;
/** how long a request may stay open before the poller gives it up */
export const REQUEST_TIMEOUT_MS = 60000;
/** how long an answer may take before the numbers on the screen no longer count as live */
export const SLOW_ANSWER_MS = 15000;
/** the wait when an answer names no usable interval: never 0, that would ask again at once */
const DEFAULT_POLL_SECONDS = 10;

function initialState(): PollerState {
  return {
    data: null, error: false, loading: false, nextAt: 0,
  };
}

export function createPoller(deps: PollerDeps): Poller {
  const listeners = new Set<(state: PollerState) => void>();
  let state = initialState();
  let timer: unknown = null;
  let inFlight = false;
  let failures = 0;
  // the number of the current request; raising it makes every older answer count as stale
  let request = 0;
  let pending: SnapshotRequest | null = null;
  let watchdog: unknown = null;
  let removeVisible: (() => void) | null = null;
  let removeConnection: (() => void) | null = null;
  let waitingForVisible = false;

  function emit(next: Partial<PollerState>) {
    state = { ...state, ...next };
    listeners.forEach((listener) => listener(state));
  }

  function clearTimer() {
    if (timer !== null) {
      deps.clearTimer(timer);
      timer = null;
    }
  }

  function schedule(ms: number) {
    clearTimer();
    timer = deps.setTimer(() => {
      timer = null;
      // eslint-disable-next-line no-use-before-define
      poll();
    }, ms);
  }

  /** the current request is over: answered, failed or given up */
  function settle() {
    inFlight = false;
    pending = null;
    if (watchdog !== null) {
      deps.clearTimer(watchdog);
      watchdog = null;
    }
  }

  /** forgets the open request (Matomo never settles one that failed with status 0) */
  function giveUp() {
    request += 1;
    if (pending) {
      pending.abort();
    }
    settle();
  }

  function failed() {
    failures += 1;
    const wait = Math.min(MAX_BACKOFF_MS, FIRST_BACKOFF_MS * 2 ** (failures - 1));
    schedule(wait);
    emit({ error: true, loading: false, nextAt: deps.clock() + wait });
  }

  function poll() {
    if (inFlight || listeners.size === 0) {
      return;
    }
    if (deps.isHidden()) {
      waitingForVisible = true;
      return;
    }
    clearTimer();
    inFlight = true;
    request += 1;
    const mine = request;
    const sent = deps.fetch(state.data?.version ?? '');
    pending = sent;
    const guard = (ms: number, then: () => void) => {
      watchdog = deps.setTimer(() => {
        watchdog = null;
        if (mine === request && inFlight) {
          then();
        }
      }, ms);
    };
    const expire = () => {
      request += 1;
      sent.abort();
      settle();
      failed();
    };
    if (state.data && !state.error) {
      guard(SLOW_ANSWER_MS, () => {
        guard(REQUEST_TIMEOUT_MS - SLOW_ANSWER_MS, expire);
        emit({ error: true });
      });
    } else {
      // no numbers yet, or they are called old already: nothing to take back
      guard(REQUEST_TIMEOUT_MS, expire);
    }
    sent.answer.then((answer) => {
      if (mine !== request) {
        return;
      }
      settle();
      failures = 0;
      const data = answer.notModified && state.data
        ? { ...answer, payload: state.data.payload }
        : answer;
      const seconds = Number.isFinite(answer.nextPollSeconds)
        ? answer.nextPollSeconds
        : DEFAULT_POLL_SECONDS;
      const wait = Math.max(1, seconds) * 1000;
      schedule(wait);
      emit({
        data, error: false, loading: false, nextAt: deps.clock() + wait,
      });
    }, () => {
      if (mine !== request) {
        return;
      }
      settle();
      failed();
    });
    // told last: a listener that leaves here stops a poller whose request and guard are already
    // set; a retry after an error has no next try time while it runs
    emit({ loading: true, nextAt: 0 });
  }

  function start() {
    removeVisible = deps.onVisible(() => {
      if (waitingForVisible) {
        waitingForVisible = false;
        poll();
      }
    });
    removeConnection = deps.onConnection(() => {
      // back online: ask at once instead of waiting for the guard or the backoff
      if (inFlight) {
        giveUp();
      }
      clearTimer();
      poll();
    }, () => {
      // offline: an open request will never answer; say so now
      if (inFlight) {
        giveUp();
      }
      clearTimer();
      failed();
    });
    poll();
  }

  /**
   * The last listener left: cancel the open request and forget everything. A board that comes back
   * later (Matomo's page changes keep this poller in window.fwldPollers) waits for fresh numbers
   * instead of showing old ones as live, and starts without the old backoff.
   */
  function stop() {
    giveUp();
    clearTimer();
    waitingForVisible = false;
    failures = 0;
    state = initialState();
    if (removeVisible) {
      removeVisible();
      removeVisible = null;
    }
    if (removeConnection) {
      removeConnection();
      removeConnection = null;
    }
  }

  return {
    subscribe(listener) {
      listeners.add(listener);
      if (listeners.size === 1) {
        start();
      } else {
        listener(state);
      }
      return () => {
        if (listeners.delete(listener) && listeners.size === 0) {
          stop();
        }
      };
    },
    refresh() {
      // after an error a request still open is a hung retry: Retry gives it up and asks again
      if (inFlight && state.error) {
        giveUp();
      }
      if (!inFlight) {
        poll();
      }
    },
    active() {
      return listeners.size > 0;
    },
  };
}
