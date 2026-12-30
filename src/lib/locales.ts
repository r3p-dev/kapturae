export const LOCALES = ['en', 'id'] as const

export type Locale = (typeof LOCALES)[number]

export const DEFAULT_LOCALE: Locale = 'en'

export function localeFromPath(pathname: string): Locale {
  return pathname === '/id' || pathname.startsWith('/id/') ? 'id' : DEFAULT_LOCALE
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
  const hashIndex = path.indexOf('#')
  const hash = hashIndex === -1 ? '' : path.slice(hashIndex)
  const withoutHash = hashIndex === -1 ? path : path.slice(0, hashIndex)
  const queryIndex = withoutHash.indexOf('?')
  const query = queryIndex === -1 ? '' : withoutHash.slice(queryIndex)
  const pathname = queryIndex === -1 ? withoutHash : withoutHash.slice(0, queryIndex)

  const bare = stripLocale(pathname)
  const normalized = bare.length > 1 ? bare.replace(/\/+$/, '') : bare
  const localized =
    locale === DEFAULT_LOCALE
      ? normalized
      : normalized === '/'
        ? `/${locale}`
        : `/${locale}${normalized}`

  return `${localized}${query}${hash}`
}
