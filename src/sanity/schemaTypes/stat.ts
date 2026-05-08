import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'stat',
  title: 'İstatistikler',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'İstatistik Başlığı',
      type: 'object',
      description: 'Örn: Verilen Eğitim Sayısı',
      fields: [
        { name: 'tr', title: 'Türkçe', type: 'string', validation: (Rule) => Rule.required() },
        { name: 'en', title: 'İngilizce', type: 'string', validation: (Rule) => Rule.required() }
      ]
    }),
    defineField({
      name: 'value',
      title: 'Sayısal Değer',
      type: 'number',
      description: 'Örn: 500',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'suffix',
      title: 'Sonek (Opsiyonel)',
      type: 'string',
      description: 'Örn: + (Eğer sayının sonuna artı koymak isterseniz)',
    }),
  ],
})
