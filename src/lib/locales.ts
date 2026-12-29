export const LOCALES = ['en', 'id'] as const

export type Locale = (typeof LOCALES)[number]

export const DEFAULT_LOCALE: Locale = 'en'

const PREFIX = /^\/id(?=\/|$)/

export function localeOf(pathname: string): Locale {
  return PREFIX.test(pathname) ? 'id' : DEFAULT_LOCALE
}

export function withoutLocale(pathname: string) {
  return pathname.replace(PREFIX, '') || '/'
}

export function withLocale(path: string, locale: Locale) {
  if (locale === DEFAULT_LOCALE) {
    return path
  }
  return path === '/' ? `/${locale}` : `/${locale}${path}`
}
