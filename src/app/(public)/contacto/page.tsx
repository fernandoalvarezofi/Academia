import type { Metadata } from 'next'
import { ContactDetails } from '@/modules/site/components/contact-details'

export const metadata: Metadata = {
  title: 'Contacto',
  description: 'Correo electrónico y teléfonos de contacto del Laboratorio Cliclex.',
}

export default function ContactPage() {
  return <ContactDetails />
}
