import type { Reroute } from '@sveltejs/kit'
import { withoutLocale } from '$lib/locales'

export const reroute: Reroute = ({ url }) => withoutLocale(url.pathname)
