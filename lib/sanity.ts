import { createClient } from 'next-sanity'
import imageUrlBuilder from '@sanity/image-url'
import type { SanityImage } from './types'

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'placeholder'
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
export const apiVersion = '2024-01-01'

export const isSanityConfigured =
  Boolean(process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) &&
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID !== 'tu_project_id'

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true
})

const builder = imageUrlBuilder(client)

export function imageUrl(source: SanityImage | string | undefined, width = 1200, height?: number) {
  if (!source) return ''
  if (typeof source === 'string') return source

  let image = builder.image(source).width(width).auto('format').quality(90)
  if (height) image = image.height(height).fit('crop')
  return image.url()
}

export async function sanityFetch<T>(query: string, params: Record<string, unknown> = {}) {
  if (!isSanityConfigured) return null

  try {
    return await client.fetch<T>(query, params, {
      next: { revalidate: 60 }
    })
  } catch (error) {
    console.error('Sanity fetch error:', error)
    return null
  }
}
