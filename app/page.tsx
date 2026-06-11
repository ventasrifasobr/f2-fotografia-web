import Image from 'next/image'
import Link from 'next/link'
import { GalleryCard } from '@/components/GalleryCard'
import { PlanCard } from '@/components/PlanCard'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { VideoCard } from '@/components/VideoCard'
import { getFeaturedGalleries, getFeaturedVideos, getPlans, getSiteSettings } from '@/lib/queries'
import { imageUrl } from '@/lib/sanity'

export const revalidate = 60

export default async function HomePage() {
  const settings = await getSiteSettings()
  const galleries = await getFeaturedGalleries()
  const plans = await getPlans()
  const videos = await getFeaturedVideos()
  const heroImage = imageUrl(settings.heroImage, 1800, 1200) || '/images/hero.jpg'

  return (
    <main>
      <section className="relative min-h-[calc(100vh-73px)] overflow-hidden bg-paper">
        <div className="absolute inset-0">
          <Image
            src={heroImage}
            alt="Boda fotografiada por F2 Fotografía"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-paper via-paper/72 to-paper/10" />
        </div>

        <div className="relative mx-auto flex min-h-[calc(100vh-73px)] max-w-7xl items-center px-5 py-20 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.32em] text-accent">F2 Fotografía</p>
            <h1 className="mt-5 font-serif text-5xl leading-tight text-ink md:text-7xl">
              {settings.heroPhrase}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-muted">{settings.welcomeText}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/galerias"
                className="inline-flex items-center justify-center rounded-full border border-ink px-6 py-3 text-sm font-medium tracking-wide text-ink transition hover:bg-ink hover:text-white"
              >
                Ver galerías
              </Link>
              <WhatsAppButton>Cotizar mi boda</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-accent">Galerías</p>
            <h2 className="mt-3 font-serif text-4xl text-ink md:text-5xl">Bodas recientes</h2>
          </div>
          <Link href="/galerias" className="text-sm uppercase tracking-[0.2em] text-muted transition hover:text-ink">
            Ver todas
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {galleries.slice(0, 2).map((gallery, index) => (
            <GalleryCard key={gallery._id} gallery={gallery} priority={index === 0} />
          ))}
        </div>
      </section>



      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-accent">Videos</p>
              <h2 className="mt-3 font-serif text-4xl text-ink md:text-5xl">Reels y highlights</h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-muted">
                Una mirada en movimiento a las historias que contamos en cada boda.
              </p>
            </div>
            <Link href="/videos" className="text-sm uppercase tracking-[0.2em] text-muted transition hover:text-ink">
              Ver videos
            </Link>
          </div>

          {videos.length ? (
            <div className="grid gap-8 md:grid-cols-2">
              {videos.map((video) => (
                <VideoCard key={video._id} video={video} />
              ))}
            </div>
          ) : (
            <div className="border border-line bg-paper p-8 text-center">
              <p className="font-serif text-3xl text-ink">Videos próximamente</p>
              <p className="mt-3 text-sm leading-7 text-muted">
                Aquí podrás mostrar reels y highlights publicados en YouTube.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs uppercase tracking-[0.28em] text-accent">Planes de boda</p>
            <h2 className="mt-3 font-serif text-4xl text-ink md:text-5xl">Coberturas para tu día</h2>
            <p className="mt-5 text-base leading-8 text-muted">
              Cada boda es diferente. Por eso los planes se cotizan según fecha, ciudad, temporada y necesidades de cada pareja.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {plans.map((plan) => (
              <PlanCard key={plan._id} plan={plan} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.8fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-accent">Sobre F2</p>
            <h2 className="mt-3 font-serif text-4xl text-ink md:text-5xl">14 años contando bodas</h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-muted">
              Somos un equipo de 6 personas con experiencia documentando historias de amor en Sonora y Sinaloa.
            </p>
            <Link
              href="/sobre-f2"
              className="mt-8 inline-flex rounded-full border border-ink px-6 py-3 text-sm font-medium tracking-wide text-ink transition hover:bg-ink hover:text-white"
            >
              Conocer más
            </Link>
          </div>
          <div className="border border-line bg-white p-8 text-center">
            <p className="font-serif text-5xl text-ink">Hermosillo</p>
            <p className="mt-4 text-sm uppercase tracking-[0.2em] text-muted">Nogales · Obregón · Navojoa · Los Mochis</p>
          </div>
        </div>
      </section>
    </main>
  )
}
