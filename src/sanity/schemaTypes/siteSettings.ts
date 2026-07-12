import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'siteSettings',
  title: 'Site Ayarları (Site Settings)',
  type: 'document',
  fields: [
    defineField({
      name: 'phoneNumber',
      title: 'Telefon Numarası (Phone Number)',
      type: 'string',
      description: 'Sitenin iletişim kısmında ve alt kısmında (footer) görünecek olan telefon numarası.',
    }),
    defineField({
      name: 'emailAddress',
      title: 'E-Posta Adresi (Email Address)',
      type: 'string',
      description: 'Sitenin iletişim kısmında ve alt kısmında (footer) görünecek olan e-posta adresi.',
    }),
    defineField({
      name: 'instagram',
      title: 'Instagram Linki',
      type: 'url',
      description: 'Örn: https://instagram.com/hesapadi',
    }),
    defineField({
      name: 'linkedin',
      title: 'LinkedIn Linki',
      type: 'url',
      description: 'Örn: https://linkedin.com/company/hesapadi',
    }),
    defineField({
      name: 'facebook',
      title: 'Facebook Linki',
      type: 'url',
      description: 'Örn: https://facebook.com/hesapadi',
    }),
    defineField({
      name: 'youtube',
      title: 'YouTube Linki',
      type: 'url',
      description: 'Örn: https://youtube.com/@hesapadi',
    }),
    defineField({
      name: 'organizationChart',
      title: 'Organizasyon Şeması',
      type: 'image',
      description: 'Organizasyon Şeması ve Tüzük sayfasında görüntülenecek olan KEA Organizasyon Şeması görseli.',
      options: {
        hotspot: true,
      },
    }),
  ],
})
