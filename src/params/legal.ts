import { LEGAL_DOCUMENTS, type LegalDocument } from '$lib/legal/documents'
import { isOneOf } from '$lib/utils'

export function match(param: string): param is LegalDocument {
  return isOneOf(LEGAL_DOCUMENTS, param)
}
