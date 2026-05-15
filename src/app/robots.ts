import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/studio/'], // Sanity paneline botların girmesini engelliyoruz
    },
    sitemap: 'https://keskinenamelacademy.com/sitemap.xml',
  }
}
