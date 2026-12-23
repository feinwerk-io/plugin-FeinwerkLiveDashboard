/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
import { Translate } from './types';

/** Matomo's interface language (piwik.language), else the page's lang attribute. */
export function pageLanguage(): string {
  const matomo = typeof window !== 'undefined'
    ? (window as unknown as { piwik?: { language?: string } }).piwik
    : undefined;
  return matomo?.language
    || (typeof document !== 'undefined' && document.documentElement.lang)
    || 'en';
}

export function formatNumber(value: number, language: string): string {
  try {
    // always grouped, like Matomo's reports: Spanish and Italian would leave 3418 without its point
    return new Intl.NumberFormat(language, {
      maximumFractionDigits: 0, useGrouping: true,
    }).format(value);
  } catch (e) {
    return String(Math.round(value));
  }
}

/** A change in whole percent with its sign: +12 %, -8 %, 0 %. */
export function formatChange(percent: number, language: string): string {
  const sign = percent > 0 ? '+' : '';
  try {
    return sign + new Intl.NumberFormat(language, {
      style: 'percent', maximumFractionDigits: 0,
    }).format(percent / 100);
  } catch (e) {
    return `${sign}${percent}%`;
  }
}

/** from this amount on the cents only take room */
const WHOLE_AMOUNTS_FROM = 100000;

/**
 * Money with two decimals (none from 100,000 on) and the website's currency symbol where the
 * language puts a currency (Matomo gives the symbol, not the ISO code): the position comes from
 * formatting a dollar amount and swapping its symbol. The language's no-break spaces stay, so the
 * symbol never starts a line of its own in a narrow card.
 */
export function formatMoney(value: number, symbol: string, language: string): string {
  const digits = Math.abs(value) >= WHOLE_AMOUNTS_FROM ? 0 : 2;
  try {
    const parts = new Intl.NumberFormat(language, {
      style: 'currency',
      currency: 'USD',
      currencyDisplay: 'narrowSymbol',
      useGrouping: true,
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    }).formatToParts(value);
    return parts.map((p) => (p.type === 'currency' ? symbol : p.value)).join('');
  } catch (e) {
    return `${value.toFixed(digits)}\u00a0${symbol}`;
  }
}

/** How long a visit has lasted: 45 s, 4 min 20 s, 1 h 5 min. */
export function durationText(seconds: number, translate: Translate): string {
  const s = Math.max(0, Math.floor(seconds));
  if (s < 60) {
    return translate('FeinwerkLiveDashboard_DurationSeconds', s);
  }
  if (s < 3600) {
    return translate('FeinwerkLiveDashboard_DurationMinutes', Math.floor(s / 60), s % 60);
  }
  return translate(
    'FeinwerkLiveDashboard_DurationHours',
    Math.floor(s / 3600),
    Math.floor((s % 3600) / 60),
  );
}

/** An age of data: "12 s", "3 min", "2 h" (translated); empty without an age. */
export function ageText(seconds: number | null, translate: Translate): string {
  if (seconds === null) {
    return '';
  }
  if (seconds < 60) {
    return translate('FeinwerkLiveDashboard_AgeSeconds', seconds);
  }
  if (seconds < 3600) {
    return translate('FeinwerkLiveDashboard_AgeMinutes', Math.floor(seconds / 60));
  }
  return translate('FeinwerkLiveDashboard_AgeHours', Math.floor(seconds / 3600));
}

/**
 * The hours east of UTC of a manual offset as Matomo stores it for a website ("UTC+5.5", "UTC-3",
 * "UTC+5.75"), null for anything else. Intl.DateTimeFormat knows no such zones.
 */
export function utcOffsetHours(timeZone: string): number | null {
  const match = /^UTC([+-])(\d{1,2}(?:\.\d+)?)$/.exec(timeZone);
  if (!match) {
    return null;
  }
  const hours = Number(match[2]) * (match[1] === '-' ? -1 : 1);
  return hours >= -12 && hours <= 14 ? hours : null;
}

/**
 * A Unix time in the website's time zone: a zone name ("Europe/Berlin", "UTC") or one of Matomo's
 * manual offsets ("UTC+5.5"). Without a zone, or for one the browser does not know, in the
 * browser's own zone; null where the browser cannot write it in this language.
 */
function inZone(
  unixSeconds: number,
  language: string,
  timeZone: string,
  options: Intl.DateTimeFormatOptions,
): string | null {
  const write = (seconds: number, zone?: string) => (
    new Intl.DateTimeFormat(language, { ...options, timeZone: zone })
      .format(new Date(seconds * 1000))
  );
  const offset = utcOffsetHours(timeZone);
  if (offset === null && timeZone !== '') {
    try {
      return write(unixSeconds, timeZone);
    } catch (e) {
      // a zone the browser does not know: its own zone below
    }
  }
  try {
    // a fixed offset: the shifted time, written as UTC
    return offset === null ? write(unixSeconds) : write(unixSeconds + offset * 3600, 'UTC');
  } catch (e) {
    return null;
  }
}

/** The time of day (HH:MM:SS) of a Unix time in the website's time zone (see inZone). */
export function timeOfDay(unixSeconds: number, language: string, timeZone = ''): string {
  const time = inZone(unixSeconds, language, timeZone, {
    hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23',
  });
  const shifted = unixSeconds + (utcOffsetHours(timeZone) || 0) * 3600;
  return time ?? new Date(shifted * 1000).toISOString().substring(11, 19);
}

/**
 * When a visit was, in the website's time zone: the time (HH:MM), before today with the weekday
 * ("Mon 14:32"). The visits are at most 7 days old, so the weekday says which day it was: the same
 * weekday as today is the one a week ago.
 */
export function visitTime(
  unixSeconds: number,
  now: number,
  language: string,
  timeZone = '',
): string {
  const time = timeOfDay(unixSeconds, language, timeZone).substring(0, 5);
  const day = (seconds: number) => inZone(seconds, 'en', timeZone, { dateStyle: 'short' });
  if (day(unixSeconds) === day(now)) {
    return time;
  }
  const weekday = inZone(unixSeconds, language, timeZone, { weekday: 'short' });
  return weekday ? `${weekday}\u00a0${time}` : time;
}

/** the languages of the plugin's texts (lang/); in every other one Matomo shows them in English */
export const TEXT_LANGUAGES = ['de', 'en', 'es', 'fr', 'it'];

/**
 * The weekday of a Unix time in the website's time zone, for a sentence of the plugin: so in the
 * language of that sentence.
 */
export function weekdayName(unixSeconds: number, language: string, timeZone = ''): string {
  const textLanguage = TEXT_LANGUAGES.indexOf(language) === -1 ? 'en' : language;
  return inZone(unixSeconds, textLanguage, timeZone, { weekday: 'long' }) ?? '';
}

/**
 * A page URL as Matomo stores it (host and path, no protocol) shown as its path; the full URL stays
 * in the tooltip. Anything that is no URL (a title, a placeholder) stays as it is.
 */
export function pathLabel(label: string): string {
  const match = /^[a-z0-9.-]+\.[a-z]{2,}(?::\d+)?(\/.*)?$/i.exec(label);
  if (!match) {
    return label;
  }
  return match[1] || '/';
}

/** Bar width in percent of the largest count; a non-zero count shows at least 1 %. */
export function share(count: number, max: number): number {
  if (count <= 0 || max <= 0) {
    return 0;
  }
  return Math.max(1, Math.round((count / max) * 100));
}
