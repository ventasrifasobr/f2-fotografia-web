import { defineField, defineType } from 'sanity'

export const weddingPlan = defineType({
  name: 'weddingPlan',
  title: 'Planes de boda',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Nombre del plan',
      type: 'string',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'slug',
      title: 'URL / Slug',
      type: 'slug',
      options: { source: 'name', maxLength: 96 },
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'description',
      title: 'Descripción corta',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'includes',
      title: 'Incluye',
      type: 'array',
      of: [{ type: 'string' }],
      validation: (Rule) => Rule.required().min(1)
    }),
    defineField({
      name: 'image',
      title: 'Imagen opcional',
      type: 'image',
      options: { hotspot: true }
    }),
    defineField({
      name: 'order',
      title: 'Orden',
      type: 'number',
      initialValue: 0
    }),
    defineField({
      name: 'active',
      title: 'Activo en la web',
      type: 'boolean',
      initialValue: true
    }),
    defineField({
      name: 'internalNotes',
      title: 'Notas internas / precio base',
      type: 'text',
      rows: 4,
      description: 'Este campo es solo para ti. No se muestra en la página.'
    })
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'description',
      media: 'image'
    }
  }
})
