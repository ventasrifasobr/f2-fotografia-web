import { GalleryCard } from '@/components/GalleryCard'
import { PageIntro } from '@/components/PageIntro'
import { getGalleries } from '@/lib/queries'

export const revalidate = 60

export default async function GalleriesPage() {
  const galleries = await getGalleries()

  return (
    <main>
      <PageIntro
        eyebrow="Galerías"
        title="Galerías de boda"
        text="Una selección de bodas fotografiadas por F2. En cada galería mostramos el nombre de los novios y la ciudad para mantener una presentación limpia y elegante."
      />

      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8">
        <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {galleries.map((gallery, index) => (
            <GalleryCard key={gallery._id} gallery={gallery} priority={index < 3} />
          ))}
        </div>
      </section>
    </main>
  )
}
