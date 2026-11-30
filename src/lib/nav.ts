export type NavLink = { href: string; label: string };
export type NavGroup = { heading: string; links: NavLink[] };

/** The navigation, in one place. Header shows at most five items. */
export const mainNav: NavLink[] = [
  { href: '/services/', label: 'Services' },
  { href: '/about/', label: 'About' },
  { href: '/team/', label: 'Our team' },
  { href: '/new-patients/', label: 'New patients' },
  { href: '/contact/', label: 'Contact' },
];

export const footerNav: NavGroup[] = [
  {
    heading: 'Visiting us',
    links: [
      { href: '/new-patients/', label: 'New patients' },
      { href: '/book/', label: 'Book an appointment' },
      { href: '/contact/', label: 'Contact and directions' },
      { href: '/faq/', label: 'Questions' },
    ],
  },
  {
    heading: 'The clinic',
    links: [
      { href: '/services/', label: 'Services' },
      { href: '/about/', label: 'About the clinic' },
      { href: '/team/', label: 'Our team' },
      { href: '/accessibility/', label: 'Accessibility' },
    ],
  },
];

export function isCurrent(pathname: string, href: string): boolean {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(href);
}
