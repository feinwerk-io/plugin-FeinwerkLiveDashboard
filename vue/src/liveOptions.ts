/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
import {
  LIST_WINDOWS, OptionStorage, PageLabel, readOption, writeOption,
} from './board';
import { ListWindow } from './types';

/** What a viewer chooses once for the whole page. */
export interface ViewerOptions {
  listWindow: ListWindow;
  pageLabel: PageLabel;
}

type Listener = (options: ViewerOptions) => void;

export interface OptionStore {
  get(): ViewerOptions;
  /** a new choice, stored and told to every subscriber; the same value does nothing */
  set<K extends keyof ViewerOptions>(name: K, value: ViewerOptions[K]): void;
  /** returns the function that ends the subscription */
  subscribe(listener: Listener): () => void;
}

declare global {
  interface Window {
    fwldOptions?: OptionStore;
  }
}

/** the localStorage names (fwld.NAME), the same as before the choice was shared */
const STORED: Record<keyof ViewerOptions, string> = {
  listWindow: 'window',
  pageLabel: 'pageLabel',
};

/** The browser's localStorage, or a stand-in that keeps nothing where it is blocked. */
export function viewerStorage(): OptionStorage & Pick<Storage, 'removeItem'> {
  try {
    return window.localStorage;
  } catch (e) {
    return { getItem: () => null, setItem: () => undefined, removeItem: () => undefined };
  }
}

export function createOptionStore(storage: OptionStorage): OptionStore {
  const values: ViewerOptions = {
    listWindow: readOption(storage, STORED.listWindow, LIST_WINDOWS, '30'),
    pageLabel: readOption<PageLabel>(storage, STORED.pageLabel, ['url', 'title'], 'url'),
  };
  const listeners = new Set<Listener>();
  return {
    get: () => ({ ...values }),
    set(name, value) {
      if (values[name] === value) {
        return;
      }
      values[name] = value;
      writeOption(storage, STORED[name], value);
      listeners.forEach((listener) => listener({ ...values }));
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}

/**
 * The time window and URL or title choice of the page (window.fwldOptions), shared by every live
 * board and widget on it like the poller: one click changes all of them. A board subscribes while
 * it is on the page and ends its subscription when it goes, so a board Matomo dropped is not kept.
 */
export function sharedOptions(): OptionStore {
  window.fwldOptions = window.fwldOptions || createOptionStore(viewerStorage());
  return window.fwldOptions;
}
