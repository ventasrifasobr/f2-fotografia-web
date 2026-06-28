import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './sanity/schemaTypes'
import { DeleteGalleryAction } from './sanity/actions/DeleteGalleryAction'

export default defineConfig({
  name: 'default',
  title: 'F2 Fotografía',
  basePath: '/studio',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'placeholder',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Panel F2')
          .items([
            S.listItem()
              .title('Galerías - editar o eliminar')
              .schemaType('gallery')
              .child(S.documentTypeList('gallery').title('Galerías')),
            S.documentTypeListItem('video').title('Videos'),
            S.documentTypeListItem('weddingPlan').title('Planes de boda'),
            S.documentTypeListItem('siteSettings').title('Configuración general')
          ])
    }),
    visionTool()
  ],
  schema: {
    types: schemaTypes
  },
  document: {
    actions: (prev, context) =>
      context.schemaType === 'gallery'
        ? [DeleteGalleryAction, ...prev.filter((action) => action.action !== 'delete')]
        : prev
  }
})
