import { sanityFetch } from './sanity'
import { fallbackGalleries, fallbackPlans, fallbackSettings, fallbackVideos } from './fallback-data'
import type { Gallery, SiteSettings, Video, WeddingPlan } from './types'

const galleryFields = `
  _id,
  title,
  "slug": slug.current,
  city,
  place,
  date,
  coverImage,
  images,
  featured,
  order
`

const planFields = `
  _id,
  name,
  "slug": slug.current,
  description,
  includes,
  image,
  order,
  active
`

const videoFields = `
  _id,
  title,
  "slug": slug.current,
  videoUrl,
  type,
  couple,
  city,
  featured,
  order,
  published
`

export async function getSiteSettings() {
  const data = await sanityFetch<SiteSettings>(`*[_type == "siteSettings"][0]`)
  return data || fallbackSettings
}

export async function getGalleries() {
  const data = await sanityFetch<Gallery[]>(`
    *[_type == "gallery" && published == true] | order(order asc, _createdAt desc) {
      ${galleryFields}
    }
  `)
  return data?.length ? data : fallbackGalleries
}

export async function getFeaturedGalleries() {
  const data = await sanityFetch<Gallery[]>(`
    *[_type == "gallery" && published == true && featured == true] | order(order asc, _createdAt desc)[0...4] {
      ${galleryFields}
    }
  `)
  return data?.length ? data : fallbackGalleries.filter((gallery) => gallery.featured).slice(0, 4)
}

export async function getGalleryBySlug(slug: string) {
  const data = await sanityFetch<Gallery>(`
    *[_type == "gallery" && slug.current == $slug && published == true][0] {
      ${galleryFields}
    }
  `, { slug })

  return data || fallbackGalleries.find((gallery) => gallery.slug === slug) || null
}

export async function getPlans() {
  const data = await sanityFetch<WeddingPlan[]>(`
    *[_type == "weddingPlan" && active == true] | order(order asc, _createdAt asc) {
      ${planFields}
    }
  `)
  return data?.length ? data : fallbackPlans
}


export async function getVideos() {
  const data = await sanityFetch<Video[]>(`
    *[_type == "video" && published == true] | order(order asc, _createdAt desc) {
      ${videoFields}
    }
  `)
  return data?.length ? data : fallbackVideos
}

export async function getFeaturedVideos() {
  const data = await sanityFetch<Video[]>(`
    *[_type == "video" && published == true && featured == true] | order(order asc, _createdAt desc)[0...2] {
      ${videoFields}
    }
  `)
  return data?.length ? data : fallbackVideos.filter((video) => video.featured).slice(0, 2)
}
