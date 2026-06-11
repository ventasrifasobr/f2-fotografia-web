import { defineField, defineType } from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Configuración general',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Nombre del sitio', type: 'string', initialValue: 'F2 Fotografía' }),
    defineField({ name: 'logo', title: 'Logo', type: 'image', options: { hotspot: true } }),
    defineField({
      name: 'heroPhrase',
      title: 'Frase principal',
      type: 'string',
      initialValue: 'Historias reales contadas con luz, emoción y detalle.'
    }),
    defineField({
      name: 'welcomeText',
      title: 'Texto de bienvenida',
      type: 'text',
      rows: 4
    }),
    defineField({ name: 'heroImage', title: 'Foto principal de inicio', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'whatsapp', title: 'WhatsApp', type: 'string', initialValue: '6442484484' }),
    defineField({ name: 'instagram', title: 'Instagram', type: 'string', initialValue: 'fotografia_f2' }),
    defineField({
      name: 'cities',
      title: 'Ciudades donde trabajan',
      type: 'array',
      of: [{ type: 'string' }],
      initialValue: ['Hermosillo', 'Nogales', 'Obregón', 'Navojoa', 'Los Mochis']
    }),
    defineField({
      name: 'aboutTitle',
      title: 'Título de Sobre F2',
      type: 'string',
      initialValue: 'Sobre F2 Fotografía'
    }),
    defineField({
      name: 'aboutText',
      title: 'Texto de Sobre F2',
      type: 'text',
      rows: 7
    }),
    defineField({ name: 'aboutImage', title: 'Foto de Sobre F2', type: 'image', options: { hotspot: true } })
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'heroPhrase',
      media: 'logo'
    }
  }
})
