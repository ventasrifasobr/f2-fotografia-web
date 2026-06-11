import { defineField, defineType } from 'sanity'

export const video = defineType({
  name: 'video',
  title: 'Videos',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Título del video',
      type: 'string',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'slug',
      title: 'URL / Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'videoUrl',
      title: 'Link de YouTube',
      type: 'url',
      description: 'Pega aquí el link del reel, highlight o video publicado en YouTube.',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'type',
      title: 'Tipo de video',
      type: 'string',
      options: {
        list: [
          { title: 'Reel', value: 'Reel' },
          { title: 'Highlight', value: 'Highlight' },
          { title: 'Cinemático', value: 'Cinemático' }
        ]
      }
    }),
    defineField({
      name: 'couple',
      title: 'Pareja o evento',
      type: 'string'
    }),
    defineField({
      name: 'city',
      title: 'Ciudad',
      type: 'string'
    }),
    defineField({
      name: 'featured',
      title: 'Destacar en inicio',
      type: 'boolean',
      initialValue: false
    }),
    defineField({
      name: 'order',
      title: 'Orden',
      type: 'number',
      initialValue: 0
    }),
    defineField({
      name: 'published',
      title: 'Publicado en la web',
      type: 'boolean',
      initialValue: true
    })
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'type'
    }
  }
})
