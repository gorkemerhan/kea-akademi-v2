import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://keskinenamelacademy.com'

  // Temel sayfalarımız
  const routes = [
    '',
    '/hakkimizda',
    '/egitimler',
    '/universiteler',
    '/emaye-genel-bakis',
    '/iletisim',
  ]

  // Hem TR hem EN lokasyonları için sitemap oluşturuyoruz
  const sitemapEntries: MetadataRoute.Sitemap = []

  routes.forEach((route) => {
    sitemapEntries.push({
      url: `${baseUrl}/tr${route}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: route === '' ? 1 : 0.8,
    })
    
    sitemapEntries.push({
      url: `${baseUrl}/en${route}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: route === '' ? 1 : 0.8,
    })
  })

  // Ana dil yönlendirmesini (kök URL) de ekleyelim
  sitemapEntries.unshift({
    url: baseUrl,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 1,
  })

  return sitemapEntries
}
