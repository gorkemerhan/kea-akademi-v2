import { getLocale } from 'next-intl/server'
import { client } from '@/sanity/lib/client'
import ContactClient from './ContactClient'

// Revalidate contact settings every hour (or set to 0 for dynamic)
export const revalidate = 3600

export default async function IletisimPage() {
  const locale = (await getLocale()) as 'tr' | 'en'

  // Fetch site settings from Sanity
  const siteSettings = await client.fetch(`*[_type == "siteSettings"][0]{
    phoneNumber,
    emailAddress
  }`)

  return <ContactClient locale={locale} contactData={siteSettings} />
}
