export const LOCALES = ['en', 'id'] as const

export type Locale = (typeof LOCALES)[number]

export const DEFAULT_LOCALE: Locale = 'en'

export function localeFromPath(pathname: string): Locale {
  if (pathname === '/id' || pathname.startsWith('/id/')) {
    return 'id'
  }
  return DEFAULT_LOCALE
}

export function stripLocale(pathname: string): string {
  if (pathname === '/id') {
    return '/'
  }
  if (pathname.startsWith('/id/')) {
    return pathname.slice(3)
  }
  return pathname
}

export function localizePath(path: string, locale: Locale = DEFAULT_LOCALE): string {
  if (locale === DEFAULT_LOCALE) {
    return path
  }
  if (path === '/') {
    return `/${locale}`
  }
  return `/${locale}${path}`
}
