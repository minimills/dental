/**
 * THE ONE FILE for integration settings.
 *
 * Nothing here is a secret — every value is a PUBLIC_ variable that ends up in
 * the built HTML. Real secrets never belong in this project; it is a static
 * site with no server of its own.
 *
 * Every integration is OFF until its variables are filled in, and the site
 * must build and work with all of them off. Components guard on the `enabled`
 * flags below, never on import.meta.env directly.
 *
 * See .env.example for what each variable means and where to find its value.
 */

const env = import.meta.env;

/** Treats missing, empty and whitespace-only values as unset. */
function str(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function url(value: unknown): string {
  const v = str(value);
  if (!v) return '';
  try {
    const parsed = new URL(v);
    // Only ever embed or link over https, so a typo cannot downgrade the page.
    return parsed.protocol === 'https:' ? parsed.toString().replace(/\/$/, '') : '';
  } catch {
    return '';
  }
}

/* -------------------------------------------------------------------------
   Umami — privacy-friendly analytics. Live now.
------------------------------------------------------------------------- */
const umamiHost = url(env.PUBLIC_UMAMI_HOST);
const umamiWebsiteId = str(env.PUBLIC_UMAMI_WEBSITE_ID);

export const umami = {
  enabled: Boolean(umamiHost && umamiWebsiteId),
  scriptUrl: umamiHost ? `${umamiHost}/script.js` : '',
  websiteId: umamiWebsiteId,
  /** Set to '1' to also count visits while developing. */
  trackLocalhost: str(env.PUBLIC_UMAMI_TRACK_LOCALHOST) === '1',
} as const;

/* -------------------------------------------------------------------------
   Uptime Kuma — uptime monitoring and a public status page. Live now.
------------------------------------------------------------------------- */
const statusUrl = url(env.PUBLIC_UPTIME_KUMA_STATUS_URL);

export const uptimeKuma = {
  enabled: Boolean(statusUrl),
  statusUrl,
  /** Shows the /status/ link in the header and footer when true. */
  showInNav: Boolean(statusUrl) && str(env.PUBLIC_UPTIME_KUMA_SHOW_IN_NAV) !== '0',
} as const;

/* -------------------------------------------------------------------------
   Easy!Appointments — online booking. Planned.
   Until it is set up, every Book button falls back to the phone number and
   then to the contact page. See components/integrations/BookButton.astro.
------------------------------------------------------------------------- */
const bookingUrl = url(env.PUBLIC_EASYAPPOINTMENTS_URL);

export const booking = {
  enabled: Boolean(bookingUrl),
  url: bookingUrl,
  /** 'page' embeds the booking form on /book/, 'link' sends visitors away. */
  mode: str(env.PUBLIC_EASYAPPOINTMENTS_MODE) === 'page' ? 'page' : 'link',
  /** Height of the embedded form in pixels. */
  embedHeight: Number(str(env.PUBLIC_EASYAPPOINTMENTS_HEIGHT)) || 900,
} as const;

/* -------------------------------------------------------------------------
   Invoice Ninja — invoices and the client portal. Planned.
------------------------------------------------------------------------- */
const portalUrl = url(env.PUBLIC_INVOICE_NINJA_PORTAL_URL);

export const invoicing = {
  enabled: Boolean(portalUrl),
  portalUrl,
  label: str(env.PUBLIC_INVOICE_NINJA_LABEL) || 'Pay an invoice',
} as const;

/* -------------------------------------------------------------------------
   Listmonk — newsletter. Planned.
------------------------------------------------------------------------- */
const listmonkUrl = url(env.PUBLIC_LISTMONK_URL);
const listmonkListUuid = str(env.PUBLIC_LISTMONK_LIST_UUID);

export const newsletter = {
  enabled: Boolean(listmonkUrl && listmonkListUuid),
  /** Listmonk's public subscription endpoint. */
  actionUrl: listmonkUrl ? `${listmonkUrl}/subscription/form` : '',
  listUuid: listmonkListUuid,
  heading: str(env.PUBLIC_LISTMONK_HEADING) || 'Clinic news',
} as const;

/* -------------------------------------------------------------------------
   Everything, for debugging and for the /status/ page.
------------------------------------------------------------------------- */
export const integrations = {
  umami,
  uptimeKuma,
  booking,
  invoicing,
  newsletter,
} as const;

export type IntegrationName = keyof typeof integrations;

/** Used by /status/ to show the owner what is wired up. */
export function integrationSummary(): { name: string; enabled: boolean; note: string }[] {
  return [
    { name: 'Umami analytics', enabled: umami.enabled, note: 'Visitor counts' },
    { name: 'Uptime Kuma', enabled: uptimeKuma.enabled, note: 'Uptime and status page' },
    { name: 'Easy!Appointments', enabled: booking.enabled, note: 'Online booking' },
    { name: 'Invoice Ninja', enabled: invoicing.enabled, note: 'Invoices and client portal' },
    { name: 'Listmonk', enabled: newsletter.enabled, note: 'Newsletter signup' },
  ];
}
