import { page } from '$app/state'
import { localeFromPath, localizePath as localizePathForLocale, type Locale } from './locales'
import { en } from './messages/en'
import { id } from './messages/id'

type Placeholder<Text extends string> = Text extends `${string}{${infer Name}}${infer Rest}`
  ? Name | Placeholder<Rest>
  : never

type Values<Name extends string> = [Name] extends [never]
  ? []
  : [values: Record<Name, string | number>]

export type MessageKey = keyof typeof en

const MESSAGES: Record<Locale, Record<MessageKey, string>> = { en, id }

export function getLocale(): Locale {
  return localeFromPath(page.url.pathname)
}

export function localizePath(path: string, locale: Locale = getLocale()): string {
  return localizePathForLocale(path, locale)
}

export function t<Key extends MessageKey>(
  key: Key,
  ...rest: Values<Placeholder<(typeof en)[Key]>>
): string {
  const values = rest[0] as Record<string, string | number> | undefined
  const template = MESSAGES[getLocale()][key]
  if (!values) {
    return template
  }

  return template.replace(/\{(\w+)\}/g, (placeholder, name: string) =>
    name in values ? String(values[name]) : placeholder,
  )
}
