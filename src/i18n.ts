export type Lang = 'en' | 'it';
export type L = { en: string; it: string };

/** Pick the right language from a bilingual value (plain strings pass through). */
export function tr(v: L | string, lang: Lang): string {
  return typeof v === 'string' ? v : v[lang];
}

/** Build a localized path: url('/research', 'it') -> '/it/research' */
export function url(path: string, lang: Lang): string {
  const clean = path === '/' ? '' : path;
  return lang === 'en' ? clean || '/' : `/it${clean}`;
}

/** Path of the same page in the other language. */
export function switchPath(pathname: string, to: Lang): string {
  const bare = pathname.replace(/^\/it(?=\/|$)/, '').replace(/\/$/, '') || '/';
  return url(bare, to);
}

export const nav: { path: string; label: L }[] = [
  { path: '/', label: { en: 'Home', it: 'Home' } },
  { path: '/research', label: { en: 'Research', it: 'Ricerca' } },
  { path: '/projects', label: { en: 'Projects & Tools', it: 'Progetti e Tool' } },
  { path: '/publications', label: { en: 'Publications', it: 'Pubblicazioni' } },
  { path: '/teaching', label: { en: 'Teaching', it: 'Didattica' } },
  { path: '/theses', label: { en: 'Theses', it: 'Tesi' } },
  { path: '/service', label: { en: 'Service & Awards', it: 'Servizi e Premi' } },
];

export const ui = {
  skip: { en: 'Skip to content', it: 'Vai al contenuto' },
  menu: { en: 'Menu', it: 'Menu' },
  contact: { en: 'Contact', it: 'Contatti' },
  current: { en: 'Current', it: 'In corso' },
  past: { en: 'Past research lines', it: 'Linee di ricerca passate' },
  website: { en: 'Website', it: 'Sito web' },
  code: { en: 'Code', it: 'Codice' },
  video: { en: 'Video', it: 'Video' },
  docs: { en: 'Docs', it: 'Documentazione' },
  lastUpdate: { en: 'Last updated', it: 'Ultimo aggiornamento' },
  readMore: { en: 'Read more', it: 'Approfondisci' },
} satisfies Record<string, L>;
