import type { Locale } from '$lib/locales'
import type { LegalDocument } from '$lib/site/legal'
import { enLegal, type LegalPage, type LegalSection } from './en'
import { idLegal } from './id'

export const LEGAL_UPDATED = '2026-12-30'

export type { LegalPage, LegalSection }

export const LEGAL_PAGES: Record<Locale, Record<LegalDocument, LegalPage>> = {
  en: enLegal,
  id: idLegal,
}
