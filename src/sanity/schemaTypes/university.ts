import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'university',
  title: 'İşbirlikleri (Üniversiteler)',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Üniversite Adı',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'logo',
      title: 'Üniversite Logosu',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    }),
  ],
})
