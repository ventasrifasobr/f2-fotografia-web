import Image from 'next/image'
import Link from 'next/link'
import { imageUrl } from '@/lib/sanity'
import type { Gallery } from '@/lib/types'

type GalleryCardProps = {
  gallery: Gallery
  priority?: boolean
}

export function GalleryCard({ gallery, priority = false }: GalleryCardProps) {
  const src = imageUrl(gallery.coverImage, 900, 1100) || '/images/hero.jpg'

  return (
    <Link href={`/galerias/${gallery.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-line">
        <Image
          src={src}
          alt={`${gallery.title} - ${gallery.city}`}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition duration-700 group-hover:scale-105"
          priority={priority}
        />
      </div>
      <div className="pt-4 text-center">
        <h3 className="font-serif text-2xl text-ink">{gallery.title}</h3>
        <p className="mt-1 text-sm uppercase tracking-[0.18em] text-muted">{gallery.city}</p>
      </div>
    </Link>
  )
}
