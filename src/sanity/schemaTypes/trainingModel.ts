import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'trainingModel',
  title: 'Eğitim Modelleri (Alt Kartlar)',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Model Başlığı',
      type: 'string',
      description: 'Örn: Teorik Akademi',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Açıklama',
      type: 'text',
      description: 'Modelin kısa açıklaması.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'icon',
      title: 'İkon Seçimi',
      type: 'string',
      description: 'Kullanılacak ikon tipi: book, flask, microscope, activity',
      options: {
        list: [
          { title: 'Kitap (Teorik)', value: 'book' },
          { title: 'Deney Tüpü (Pratik)', value: 'flask' },
          { title: 'Mikroskop (Hata Analizi)', value: 'microscope' },
          { title: 'Aktivite (Ölçüm)', value: 'activity' },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'color',
      title: 'Kart Rengi (Hex)',
      type: 'string',
      description: 'Örn: #004d71 veya var(--color-kea-orange)',
    }),
    defineField({
      name: 'order',
      title: 'Sıralama',
      type: 'number',
    }),
  ],
})
