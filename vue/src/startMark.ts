/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

/**
 * The start mark of the minute chart ("what came since the newsletter went out?"): a minute the
 * viewer clicked. The board compares the new visits since then with the same time before it, from
 * the minutes the browser already has. Nothing is sent to or read from the server.
 */
export interface StartMark {
  /** the Unix time the marked minute starts */
  minute: number;
  /**
   * the new visits of each minute before it, oldest first, as they were when the mark was set: they
   * no longer change, but leave the values of the last hour minute by minute
   */
  before: number[];
  /** those visits were projected from a sample */
  estimated: boolean;
}

export interface MarkResult {
  minute: number;
  /** null while the data does not reach the mark (a database that is behind) */
  since: number | null;
  /** the new visits in the same time before the mark, null where too few minutes are known */
  before: number | null;
}

type MarkStorage = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;
type Listener = (mark: StartMark | null) => void;

export interface MarkStore {
  get(): StartMark | null;
  /** a new mark or none, stored and told to every subscriber */
  set(mark: StartMark | null): void;
  /** returns the function that ends the subscription */
  subscribe(listener: Listener): () => void;
}

declare global {
  interface Window {
    fwldMarks?: Record<string, MarkStore>;
  }
}

const sum = (values: number[]): number => values.reduce((total, value) => total + value, 0);

/** The place of a minute in the values, of which the last one is the minute of `end`. */
function indexOf(minute: number, values: number[], end: number): number {
  return values.length - 1 - (Math.floor(end / 60) - Math.floor(minute / 60));
}

/** A mark on one of the minutes of the values (new visits per minute up to `end`), else null. */
export function createMark(
  minute: number,
  values: number[],
  end: number,
  estimated = false,
): StartMark | null {
  const index = indexOf(minute, values, end);
  return index >= 0 && index < values.length
    ? { minute, before: values.slice(0, index), estimated }
    : null;
}

/**
 * The new visits since the mark and in the same time before it; null when the marked minute is no
 * longer in the values (the last hour) or there are none. The running minute is not over yet: the
 * oldest minute of the time before counts with the same share.
 */
export function markResult(mark: StartMark, values: number[], end: number): MarkResult | null {
  const index = indexOf(mark.minute, values, end);
  if (index < 0 || !values.length) {
    return null;
  }
  const minutes = values.length - index;
  const { minute } = mark;
  if (minutes <= 0) {
    return { minute, since: null, before: null };
  }
  const since = sum(values.slice(index));
  if (minutes > mark.before.length) {
    return { minute, since, before: null };
  }
  const [oldest, ...whole] = mark.before.slice(-minutes);
  const share = (end % 60) / 60;
  return { minute, since, before: Math.round(sum(whole) + oldest * share) };
}

/** A stored mark, null for anything else. */
function parse(text: string | null): StartMark | null {
  const value = JSON.parse(text || 'null');
  const valid = value && Number.isInteger(value.minute) && Array.isArray(value.before)
    && value.before.every((count: unknown) => typeof count === 'number');
  return valid
    ? { minute: value.minute, before: value.before, estimated: value.estimated === true }
    : null;
}

/** The mark of one website (localStorage key fwld.mark.ID). */
export function createMarkStore(storage: MarkStorage, idSite: number | string): MarkStore {
  const key = `fwld.mark.${idSite}`;
  let current: StartMark | null = null;
  try {
    current = parse(storage.getItem(key));
  } catch (e) {
    // blocked storage or a value from somewhere else: no mark
  }
  const listeners = new Set<Listener>();
  return {
    get: () => current,
    set(mark) {
      current = mark;
      try {
        if (mark) {
          storage.setItem(key, JSON.stringify(mark));
        } else {
          storage.removeItem(key);
        }
      } catch (e) {
        // private windows and blocked storage: the mark lasts for this page only
      }
      listeners.forEach((listener) => listener(mark));
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}

/** The store every board of the page shares for a website, like the poller. */
export function sharedMark(storage: MarkStorage, idSite: number | string): MarkStore {
  const stores = window.fwldMarks || {};
  window.fwldMarks = stores;
  stores[String(idSite)] = stores[String(idSite)] || createMarkStore(storage, idSite);
  return stores[String(idSite)];
}
