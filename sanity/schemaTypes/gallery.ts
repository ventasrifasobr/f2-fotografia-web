import { defineField, defineType } from 'sanity'
import { BulkImageArrayInput } from '../components/BulkImageArrayInput'

export const gallery = defineType({
  name: 'gallery',
  title: 'Galerías',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Nombre de los novios',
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
      name: 'city',
      title: 'Ciudad visible en la web',
      type: 'string',
      description: 'Ejemplo: Álamos, Sonora',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'place',
      title: 'Lugar de la boda',
      type: 'string'
    }),
    defineField({
      name: 'date',
      title: 'Fecha',
      type: 'date'
    }),
    defineField({
      name: 'coverImage',
      title: 'Foto de portada',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'images',
      title: 'Fotos de la galería',
      description: 'Usa el botón de carga masiva para seleccionar varias fotos de una sola vez.',
      type: 'array',
      components: {
        input: BulkImageArrayInput
      },
      of: [
        {
          type: 'image',
          options: { hotspot: true }
        }
      ]
    }),
    defineField({
      name: 'published',
      title: 'Publicar en la web',
      type: 'boolean',
      initialValue: true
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
    })
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'city',
      media: 'coverImage'
    }
  }
})
