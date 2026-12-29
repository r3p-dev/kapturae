import { page } from '$app/state'
import { localeOf, withLocale, type Locale } from './locales'
import { en, type Messages } from './messages/en'
import { id } from './messages/id'

type Placeholder<Text extends string> = Text extends `${string}{${infer Name}}${infer Rest}`
  ? Name | Placeholder<Rest>
  : never

type Values<Name extends string> = [Name] extends [never]
  ? []
  : [values: Record<Name, string | number>]

export type MessageKey = keyof typeof en

const MESSAGES: Record<Locale, Messages> = { en, id }

export function getLocale() {
  return localeOf(page.url.pathname)
}

export function localizePath(path: string) {
  return withLocale(path, getLocale())
}

export function t<Key extends MessageKey>(
  key: Key,
  ...[values]: Values<Placeholder<(typeof en)[Key]>>
) {
  const text = MESSAGES[getLocale()][key]
  return values
    ? text.replace(/\{(\w+)\}/g, (match, name) =>
        String(values[name as keyof typeof values] ?? match),
      )
    : text
}
