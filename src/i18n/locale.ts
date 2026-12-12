import { getRelativeLocaleUrl } from 'astro:i18n';

export type Locale = 'pt-BR' | 'en';

export function getLocale(currentLocale?: string): Locale {
  return currentLocale === 'en' ? 'en' : 'pt-BR';
}

export function useLocale(currentLocale?: string) {
  const locale = getLocale(currentLocale);
  return {
    locale,
    english: locale === 'en',
    formatLocale: locale === 'en' ? 'en-US' : 'pt-BR',
    t: (pt: string, en: string) => locale === 'en' ? en : pt,
    local: (path: string) => localizedPath(locale, path),
  };
}

export function localizedPath(locale: Locale, path: string): string {
  const [pathname, suffix = ''] = path.match(/^([^?#]*)(.*)$/)?.slice(1) ?? [path];
  const url = getRelativeLocaleUrl(locale, pathname.replace(/^\/+|\/+$/g, ''));
  return url.replace(/\/?$/, '/') + suffix;
}

export function pathWithoutLocale(pathname: string): string {
  return pathname.replace(/^\/en(?=\/|$)/, '') || '/';
}
