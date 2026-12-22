/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

import { Row } from './types';

/** A page of Matomo's reporting menu: [category, subcategory]. */
export type ReportPage = [string, string];

/** The report pages this Matomo has (Format/ReportPages.php); a missing one means no link. */
export interface ReportPages {
  pageUrls?: ReportPage;
  pageTitles?: ReportPage;
  campaigns?: ReportPage;
  /** Matomo's referrer type => page */
  channels?: Record<string, ReportPage>;
  /** the category of the goal pages, the subcategory is the goal's id */
  goals?: string;
  orders?: ReportPage;
}

/**
 * The address of a report page for today, on the page the viewer is on: Matomo opens it without
 * loading anew, a middle click opens it in a new tab. '' without such a page.
 */
export function reportHref(idSite: number | string, page?: ReportPage): string {
  if (!page) {
    return '';
  }
  const [category, subcategory] = page.map(encodeURIComponent);
  return `#?idSite=${encodeURIComponent(String(idSite))}&period=day&date=today`
    + `&category=${category}&subcategory=${subcategory}`;
}

/**
 * Whether the address belongs to Matomo's own reporting page (reports and dashboards), the only one
 * that opens a report from the part after the "#". An embedded or shared widget has no reports.
 */
export function inReportingPage(address: Record<string, unknown>): boolean {
  return address.module === 'CoreHome' && address.action === 'index';
}

/** The rows of a list, each with the address of its report. */
export function linked(rows: Row[], href: (row: Row) => string): Row[] {
  return rows.map((row) => ({ ...row, href: href(row) }));
}
