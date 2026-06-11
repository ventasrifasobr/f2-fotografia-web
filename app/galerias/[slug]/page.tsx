import Image from 'next/image'
import { notFound } from 'next/navigation'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { getGalleryBySlug } from '@/lib/queries'
import { imageUrl } from '@/lib/sanity'

type GalleryDetailPageProps = {
  params: Promise<{ slug: string }>
}

export const revalidate = 60

export default async function GalleryDetailPage({ params }: GalleryDetailPageProps) {
  const { slug } = await params
  const gallery = await getGalleryBySlug(slug)

  if (!gallery) notFound()

  const images = gallery.images?.length ? gallery.images : [gallery.coverImage].filter(Boolean)

  return (
    <main>
      <section className="mx-auto max-w-4xl px-5 py-16 text-center lg:px-8 lg:py-24">
        <p className="text-xs uppercase tracking-[0.28em] text-accent">Galería</p>
        <h1 className="mt-4 font-serif text-5xl leading-tight text-ink md:text-7xl">{gallery.title}</h1>
        <p className="mt-4 text-sm uppercase tracking-[0.2em] text-muted">{gallery.city}</p>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20 lg:px-8">
        <div className="grid gap-5 md:grid-cols-2">
          {images.map((image, index) => {
            const src = imageUrl(image, 1400)
            return (
              <div key={`${gallery.slug}-${index}`} className="relative aspect-[4/5] overflow-hidden bg-line">
                <Image
                  src={src}
                  alt={`${gallery.title} imagen ${index + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                  priority={index < 2}
                />
              </div>
            )
          })}
        </div>

        <div className="mt-14 text-center">
          <WhatsAppButton
            message={`Hola, vi la galería de ${gallery.title} en F2 Fotografía y me gustaría cotizar mi boda.\n\nFecha de mi boda:\nCiudad:\nLugar del evento:`}
          >
            Cotizar mi boda
          </WhatsAppButton>
        </div>
      </section>
    </main>
  )
}
