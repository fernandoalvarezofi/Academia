import type { Metadata } from 'next'
import { privacyPolicy } from '@/modules/legal/documents'
import { LegalDocumentView } from '@/modules/legal/components/legal-document-view'

export const metadata: Metadata = { title: privacyPolicy.title, description: privacyPolicy.summary }

export default function PrivacyPage() {
  return <LegalDocumentView document={privacyPolicy} />
}
