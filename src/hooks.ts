import type { Reroute } from '@sveltejs/kit'
import { stripLocale } from '$lib/locales'

export const reroute: Reroute = function ({ url }) {
  return stripLocale(url.pathname)
}
