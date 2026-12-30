import type { Locale } from '$lib/locales'
import type { LegalDocument } from './documents.ts'
import { enLegal, type LegalPage, type LegalSection } from './en.ts'
import { idLegal } from './id.ts'

export type { LegalPage, LegalSection }

export const LEGAL_PAGES: Record<Locale, Record<LegalDocument, LegalPage>> = {
  en: enLegal,
  id: idLegal,
}
