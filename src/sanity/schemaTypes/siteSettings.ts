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
  ],
})
