import type { Metadata } from 'next'
import { termsOfUse } from '@/modules/legal/documents'
import { LegalDocumentView } from '@/modules/legal/components/legal-document-view'

export const metadata: Metadata = { title: termsOfUse.title, description: termsOfUse.summary }

export default function TermsPage() {
  return <LegalDocumentView document={termsOfUse} />
}
