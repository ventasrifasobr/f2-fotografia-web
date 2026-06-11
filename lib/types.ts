export type SanityImage = {
  _type?: 'image'
  asset?: {
    _ref?: string
    _type?: 'reference'
  }
  alt?: string
}

export type Gallery = {
  _id: string
  title: string
  slug: string
  city: string
  place?: string
  date?: string
  coverImage?: SanityImage | string
  images?: Array<SanityImage | string>
  featured?: boolean
  order?: number
}

export type WeddingPlan = {
  _id: string
  name: string
  slug: string
  description: string
  includes: string[]
  image?: SanityImage | string
  order?: number
  active?: boolean
}

export type Video = {
  _id: string
  title: string
  slug: string
  videoUrl: string
  type?: 'Reel' | 'Highlight' | 'Cinemático' | string
  couple?: string
  city?: string
  featured?: boolean
  order?: number
  published?: boolean
}

export type SiteSettings = {
  title: string
  heroPhrase: string
  welcomeText: string
  whatsapp: string
  instagram: string
  cities: string[]
  aboutTitle: string
  aboutText: string
  heroImage?: SanityImage | string
  aboutImage?: SanityImage | string
  logo?: SanityImage | string
}
