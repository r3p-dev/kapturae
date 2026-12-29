export const LEGAL_DOCUMENTS = [
  'privacy',
  'terms',
  'deletion',
  'camera',
  'data',
  'contact',
] as const

export type LegalDocument = (typeof LEGAL_DOCUMENTS)[number]

// Change this date whenever the text in en.ts or id.ts changes.
export const LEGAL_UPDATED = '2026-12-29'
