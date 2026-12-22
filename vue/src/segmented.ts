/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

/**
 * How many segments a row of a wrapping segmented switch holds:
 * all of them while their labels fit the available width (or nothing is measured yet), else two.
 * Part of the segmented switch, shared with other plugins: no imports.
 */
export function segmentColumns(natural: number, available: number, count: number): number {
  return count <= 2 || available <= 0 || natural <= available ? count : 2;
}
