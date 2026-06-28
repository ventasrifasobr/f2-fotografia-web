import { notFound } from 'next/navigation'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { getGalleryBySlug } from '@/lib/queries'
import { getSanityImageDimensions, imageUrl } from '@/lib/sanity'

const FALLBACK_IMAGE_SIZE = {
  width: 1400,
  height: 1800
}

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

      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {images.map((image, index) => {
            const dimensions = getSanityImageDimensions(image) || FALLBACK_IMAGE_SIZE
            const ratio = dimensions.width / dimensions.height
            const isLandscape = ratio >= 1.08
            const isPanoramic = ratio >= 1.65
            const spanClass = isPanoramic
              ? 'md:col-span-2 lg:col-span-3'
              : isLandscape
                ? 'md:col-span-2'
                : ''
            const src = imageUrl(image, isPanoramic ? 2400 : isLandscape ? 2000 : 1400)

            return (
              <figure
                key={`${gallery.slug}-${index}`}
                className={`overflow-hidden bg-line ${spanClass}`}
              >
                {/* img nativo: conserva la proporción real y evita recortes de Next/Image o Sanity crop. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={`${gallery.title} imagen ${index + 1}`}
                  width={dimensions.width}
                  height={dimensions.height}
                  className="block h-auto w-full max-w-full"
                  loading={index < 3 ? 'eager' : 'lazy'}
                  decoding="async"
                />
              </figure>
            )
          })}
        </div>

        <div className="mt-14 text-center">
          <WhatsAppButton
            message={`Hola, vi la galería de ${gallery.title} en F2 Fotografía y me gustaría cotizar mi boda.

Fecha de mi boda:
Ciudad:
Lugar del evento:`}
          >
            Cotizar mi boda
          </WhatsAppButton>
        </div>
      </section>
    </main>
  )
}
