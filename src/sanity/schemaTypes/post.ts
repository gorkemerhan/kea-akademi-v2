import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'post',
  title: 'Haberler & Duyurular',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Başlık',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'summary',
      title: 'Özet',
      type: 'text',
      description: 'Haber/Duyuru özeti.',
    }),
    defineField({
      name: 'mainImage',
      title: 'Kapak Fotoğrafı',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'content',
      title: 'İçerik',
      type: 'text',
    }),
    defineField({
      name: 'publishedAt',
      title: 'Yayınlanma Tarihi',
      type: 'datetime',
    }),
  ],
})
