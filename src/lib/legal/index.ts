import type { Locale } from '$lib/locales'
import type { LegalDocument } from './documents'
import { en } from './en'
import { id } from './id'

export type Legal = Record<
  LegalDocument,
  {
    title: string
    summary: string
    sections: { title: string; body: string; href?: string }[]
  }
>

export const LEGAL: Record<Locale, Legal> = { en, id }
