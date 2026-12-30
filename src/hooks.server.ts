import type { Handle, HandleServerError } from '@sveltejs/kit'
import { localeFromPath } from '$lib/locales'

const NOT_INDEXED = /^\/(id\/)?session\/|^\/\[fallback\]$/

export const handle: Handle = function ({ event, resolve }) {
  const locale = localeFromPath(event.url.pathname)
  const isIndexed = !NOT_INDEXED.test(event.url.pathname)

  return resolve(event, {
    transformPageChunk: ({ html }) => {
      const page = html.replace('%lang%', locale)
      return isIndexed
        ? page
        : page.replace('</head>', '\t<meta name="robots" content="noindex" />\n\t</head>')
    },
  })
}

export const handleError: HandleServerError = function ({ error, status, message }) {
  if (status === 404) {
    return { message }
  }

  const id = crypto.randomUUID().slice(0, 8)
  console.error(`[${id}]`, error)

  return { message, id }
}
