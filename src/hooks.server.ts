import type { Handle } from '@sveltejs/kit'
import { localeOf, withoutLocale } from '$lib/locales'

const NOT_INDEXED = /^\/session\/|^\/\[fallback\]$/

export const handle: Handle = ({ event, resolve }) => {
  const { pathname } = event.url
  const robots = NOT_INDEXED.test(withoutLocale(pathname))
    ? '<meta name="robots" content="noindex" />'
    : ''

  return resolve(event, {
    transformPageChunk: ({ html }) =>
      html.replace('%lang%', localeOf(pathname)).replace('%robots%', robots),
  })
}
