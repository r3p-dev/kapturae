import type { Locale } from '$lib/locales'
import { enLegal, type LegalPage, type LegalSection } from './en.ts'
import { idLegal } from './id.ts'

export const LEGAL_DOCUMENTS = [
  'privacy',
  'terms',
  'deletion',
  'camera',
  'data',
  'contact',
] as const

export type LegalDocument = (typeof LEGAL_DOCUMENTS)[number]

export const LEGAL_UPDATED = '2026-12-30'

export type { LegalPage, LegalSection }

export const LEGAL_PAGES: Record<Locale, Record<LegalDocument, LegalPage>> = {
  en: enLegal,
  id: idLegal,
}
