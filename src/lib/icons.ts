/**
 * The project's only icon set. Authored paths, one consistent 24x24 grid and
 * 1.5px stroke, drawn in currentColor. No icon font, no CDN, no emoji.
 */
export const icons = {
  /* --- service marks --- */
  tooth:
    'M12 3.5c-1.4 0-2.2.6-3.2.6S7 3.5 6.2 4.1C5 5 4.6 6.8 5 9c.3 1.6.8 2.5 1.1 4.1.3 1.4.2 2.6.6 4.4.3 1.5.8 2.5 1.6 2.5 1 0 1.2-1.3 1.4-2.8.2-1.4.3-2.6 1.3-2.6s1.1 1.2 1.3 2.6c.2 1.5.4 2.8 1.4 2.8.8 0 1.3-1 1.6-2.5.4-1.8.3-3 .6-4.4.3-1.6.8-2.5 1.1-4.1.4-2.2 0-4-1.2-4.9-.8-.6-1.6-.1-2.6-.1s-1.8-.6-3.2-.6Z',
  checkup:
    'M12 20.5s-7-4.2-7-9.3V5.8l7-2.3 7 2.3v5.4c0 5.1-7 9.3-7 9.3Z|M9.2 11.6l2 2.1 3.6-4',
  scan: 'M4 8.5V6a2 2 0 0 1 2-2h2.5M15.5 4H18a2 2 0 0 1 2 2v2.5M20 15.5V18a2 2 0 0 1-2 2h-2.5M8.5 20H6a2 2 0 0 1-2-2v-2.5|M7.5 12h9',
  brush:
    'M14.5 3.5 20.5 9.5M17.5 6.5 9 15l-3.2.6a1 1 0 0 0-.8.8L4.5 19.5l3.1-.5a1 1 0 0 0 .8-.8L9 15',
  crown:
    'M4 15.5 5.5 7l4 3.5L12 5l2.5 5.5L18.5 7 20 15.5Z|M4.5 18.5h15',
  align:
    'M4 7.5h16M4 16.5h16|M8.5 5v5M15.5 5v5M8.5 14v5M15.5 14v5',
  emergency:
    'M12 3.5 20.5 7v5c0 4.6-3.6 7.6-8.5 9-4.9-1.4-8.5-4.4-8.5-9V7Z|M12 8.5v7M8.5 12h7',
  child:
    'M12 10.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z|M5.5 20.5c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5',
  implant:
    'M12 3.5v6M12 20.5v-4|M8.5 9.5h7l-1 7h-5Z|M9.5 13h5',

  /* --- interface --- */
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6 6 18',
  search: 'M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13Z|M15.5 15.5 20 20',
  phone:
    'M6.8 3.8h2.6l1.3 3.6-1.8 1.3a9.8 9.8 0 0 0 5.4 5.4l1.3-1.8 3.6 1.3v2.6a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 4.8 6a2 2 0 0 1 2-2.2Z',
  pin: 'M12 20.5s6-5.1 6-9.5a6 6 0 0 0-12 0c0 4.4 6 9.5 6 9.5Z|M12 13.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  clock: 'M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17Z|M12 7.5V12l3 2',
  mail: 'M4 6.5h16v11H4Z|M4.5 7 12 13l7.5-6',
  arrowRight: 'M5 12h13M13 6.5 19 12l-6 5.5',
  chevronDown: 'M6.5 9.5 12 15l5.5-5.5',
  check: 'M5 12.5l4.5 4.5L19 7',
  external: 'M14 4.5h5.5V10|M19 5 11 13|M18 14v4.5A1.5 1.5 0 0 1 16.5 20h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10',
  facebook:
    'M13.5 20v-7h2.4l.4-2.8h-2.8V8.4c0-.8.2-1.4 1.4-1.4h1.5V4.5c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2H8v2.8h2.5v7Z',
} as const;

export type IconName = keyof typeof icons;

export function isIconName(value: string): value is IconName {
  return value in icons;
}

/** Unknown names fall back to the tooth mark rather than rendering nothing. */
export function iconPaths(name: string): string[] {
  const key = isIconName(name) ? name : 'tooth';
  return icons[key].split('|');
}

/** Paths that are closed shapes and should be filled, not stroked. */
const FILLED: ReadonlySet<string> = new Set(['facebook', 'phone']);

export function iconIsFilled(name: string): boolean {
  return FILLED.has(name);
}
