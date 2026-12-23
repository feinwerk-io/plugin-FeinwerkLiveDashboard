/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
import { parseWorldMap, WorldMap } from './geo';
import { REQUEST_TIMEOUT_MS } from './poller';

/** how long a country's map may take before the world map stands in for it */
export const MAP_WAIT_MS = 3000;

type Get = (url: string) => Promise<string>;

// one request per page, however many boards and widgets show the map; a file that did not arrive
// is asked for again the next time it is needed
const loads: Record<string, Promise<WorldMap | null>> = {};

function getText(url: string): Promise<string> {
  // a request that hangs would keep the file from being asked for again
  const abortController = new AbortController();
  const timer = setTimeout(() => abortController.abort(), REQUEST_TIMEOUT_MS);
  return fetch(url, { credentials: 'same-origin', signal: abortController.signal }).then((r) => {
    if (r.status === 404 || r.status === 410) {
      return '';
    }
    if (!r.ok) {
      throw new Error(`HTTP ${r.status}`);
    }
    return r.text();
  }).finally(() => clearTimeout(timer));
}

/**
 * A map of Matomo, parsed; null without a URL and when Matomo lacks the file or it is unusable.
 * Rejects when the request failed: asked again later, the map may come.
 */
export function loadWorldMap(url: string, get: Get = getText): Promise<WorldMap | null> {
  if (!url) {
    return Promise.resolve(null);
  }
  if (!loads[url]) {
    loads[url] = get(url).then(parseWorldMap).catch((e) => {
      delete loads[url];
      throw e;
    });
  }
  return loads[url];
}
