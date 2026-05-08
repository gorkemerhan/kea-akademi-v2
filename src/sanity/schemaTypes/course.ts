import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'course',
  title: 'Eğitimler',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Eğitim Başlığı',
      type: 'object',
      fields: [
        { name: 'tr', title: 'Türkçe', type: 'string', validation: (Rule) => Rule.required() },
        { name: 'en', title: 'İngilizce', type: 'string', validation: (Rule) => Rule.required() }
      ]
    }),
    defineField({
      name: 'model',
      title: 'Eğitim Modeli',
      type: 'object',
      description: 'Örn: Online, Yüz yüze, Uygulamalı',
      fields: [
        { name: 'tr', title: 'Türkçe', type: 'string' },
        { name: 'en', title: 'İngilizce', type: 'string' }
      ]
    }),
    defineField({
      name: 'mainImage',
      title: 'Kapak Görseli',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'content',
      title: 'Eğitim İçeriği',
      type: 'object',
      description: 'Eğitim detaylarını buraya girebilirsiniz.',
      fields: [
        { name: 'tr', title: 'Türkçe', type: 'text' },
        { name: 'en', title: 'İngilizce', type: 'text' }
      ]
    }),
    defineField({
      name: 'order',
      title: 'Sıralama',
      type: 'number',
      description: 'Kartların hangi sırada gözükeceğini belirler (Küçük sayı önce gelir).',
    }),
  ],
})
