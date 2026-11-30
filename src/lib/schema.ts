import { site, real, fullAddress } from './site';

/**
 * Dentist schema.org JSON-LD. Fields the owner has not filled in are left out
 * entirely rather than emitted as placeholder text — Google should never be
 * told the phone number is "[CLINIC_PHONE]".
 */
export function dentistSchema(siteUrl: string) {
  const a = site.address;
  const openingHours = site.hours
    .filter((h) => h.open && h.close)
    .map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${h.day}`,
      opens: h.open,
      closes: h.close,
    }));

  const sameAs = [site.social.facebook, site.social.instagram, site.social.googleBusiness]
    .map(real)
    .filter(Boolean);

  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    name: site.name,
    url: siteUrl,
  };

  if (real(site.description)) schema.description = real(site.description);
  if (real(site.phone)) schema.telephone = real(site.phone);
  if (real(site.email)) schema.email = real(site.email);
  if (sameAs.length) schema.sameAs = sameAs;
  if (openingHours.length) schema.openingHoursSpecification = openingHours;

  const street = real(a.street);
  const locality = real(a.locality);
  const postal = real(a.postalCode);
  if (street || locality || postal) {
    schema.address = {
      '@type': 'PostalAddress',
      ...(street && { streetAddress: street }),
      ...(locality && { addressLocality: locality }),
      addressRegion: a.region,
      ...(postal && { postalCode: postal }),
      addressCountry: a.country,
    };
  }

  return schema;
}

export function breadcrumbSchema(siteUrl: string, trail: { label: string; href: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      item: new URL(item.href, siteUrl).toString(),
    })),
  };
}

export function faqSchema(entries: { question: string; answer: string }[]) {
  if (!entries.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: entries.map((entry) => ({
      '@type': 'Question',
      name: entry.question,
      acceptedAnswer: { '@type': 'Answer', text: entry.answer },
    })),
  };
}

export { fullAddress };
