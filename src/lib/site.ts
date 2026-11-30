import raw from '../content/site.json';

export type Hours = { day: string; open: string; close: string };

export type Site = typeof raw;

export const site = raw;

/** A value the owner has not filled in yet. */
export function isPlaceholder(value: unknown): boolean {
  return typeof value === 'string' && /^\[.*\]$/.test(value.trim());
}

/** Empty string when unset, so templates can hide the element. */
export function real(value: string | undefined | null): string {
  if (!value) return '';
  return isPlaceholder(value) ? '' : value;
}

/** `tel:` href, or '' when no number is set yet. */
export function telHref(): string {
  const digits = real(site.phoneLink).replace(/\D/g, '');
  return digits ? `tel:+${digits}` : '';
}

export function hasPhone(): boolean {
  return telHref() !== '';
}

const DAY_ORDER = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
] as const;

/** "8:00 am – 4:30 pm", or 'Closed'. Returns '' when times are not set. */
export function formatRange(h: Hours): string {
  if (!h.open || !h.close) return 'Closed';
  return `${formatTime(h.open)} – ${formatTime(h.close)}`;
}

export function formatTime(value: string): string {
  const [hh, mm] = value.split(':').map(Number);
  if (Number.isNaN(hh) || Number.isNaN(mm)) return value;
  const suffix = hh < 12 ? 'am' : 'pm';
  const hour = hh % 12 === 0 ? 12 : hh % 12;
  return mm === 0 ? `${hour} ${suffix}` : `${hour}:${String(mm).padStart(2, '0')} ${suffix}`;
}

export function hoursAreSet(): boolean {
  return site.hours.some((h) => h.open && h.close);
}

/**
 * Today's hours, resolved at BUILD time in the clinic's own timezone.
 * A static site cannot know the visitor's clock, so the info bar prints the
 * weekly table rather than claiming "open now" — see InfoBar.astro.
 */
export function todayHours(timeZone = 'America/Halifax'): Hours | null {
  const dayName = new Intl.DateTimeFormat('en-CA', { weekday: 'long', timeZone }).format(
    new Date(),
  );
  return site.hours.find((h) => h.day === dayName) ?? null;
}

/** Hours grouped into ranges, so "Mon – Fri 8 am – 4:30 pm" collapses. */
export function groupedHours(): { label: string; range: string }[] {
  const out: { label: string; range: string }[] = [];
  const ordered = [...site.hours].sort(
    (a, b) => DAY_ORDER.indexOf(a.day as never) - DAY_ORDER.indexOf(b.day as never),
  );
  for (const h of ordered) {
    const range = formatRange(h);
    const last = out[out.length - 1];
    if (last && last.range === range) {
      last.label = `${last.label.split(' – ')[0]} – ${h.day.slice(0, 3)}`;
    } else {
      out.push({ label: h.day.slice(0, 3), range });
    }
  }
  return out;
}

export function fullAddress(): string {
  const a = site.address;
  const street = real(a.street);
  const locality = real(a.locality);
  // "PE" on its own is not an address — treat it as nothing until a street
  // or a town is filled in, so the page shows the hint instead.
  if (!street && !locality) return '';
  return [street, locality, a.region, real(a.postalCode)].filter(Boolean).join(', ');
}
