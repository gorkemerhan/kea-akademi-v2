import { getLocale } from 'next-intl/server'
import { client } from '@/sanity/lib/client'
import ContactClient from './ContactClient'

// Revalidate contact settings every 60 seconds
export const revalidate = 60

export default async function IletisimPage() {
  const locale = (await getLocale()) as 'tr' | 'en'

  const siteSettings = await client.fetch(`*[_type == "siteSettings"][0]{
    phoneNumber,
    emailAddress,
    instagram,
    linkedin,
    facebook,
    youtube
  }`, {}, { next: { revalidate: 60 } })

  return <ContactClient locale={locale} contactData={siteSettings} />
}
