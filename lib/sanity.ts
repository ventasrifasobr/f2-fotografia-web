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

function getAssetRef(source: SanityImage | string | undefined) {
  if (!source || typeof source === 'string') return null
  return source.asset?._ref || null
}

/**
 * Builds Sanity image URLs.
 *
 * Important:
 * - When a height is provided, the image is intentionally cropped. This is useful for hero/about images.
 * - When no height is provided, the image must keep its original proportion. For galleries we use the
 *   raw asset ref instead of the full image object so Sanity crop/hotspot metadata does not cut the photo.
 */
export function imageUrl(source: SanityImage | string | undefined, width = 1200, height?: number) {
  if (!source) return ''
  if (typeof source === 'string') return source

  if (height) {
    return builder.image(source).width(width).height(height).fit('crop').auto('format').quality(90).url()
  }

  const assetRef = getAssetRef(source)
  if (assetRef) {
    return builder.image(assetRef).width(width).fit('max').auto('format').quality(92).url()
  }

  return builder.image(source).width(width).fit('max').auto('format').quality(92).url()
}

export function getSanityImageDimensions(source: SanityImage | string | undefined) {
  if (!source || typeof source === 'string') return null

  const ref = getAssetRef(source)
  if (!ref) return null

  const match = ref.match(/-(\d+)x(\d+)-/)
  if (!match) return null

  const width = Number(match[1])
  const height = Number(match[2])

  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    return null
  }

  return { width, height }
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
