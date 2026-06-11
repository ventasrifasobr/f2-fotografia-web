import Image from 'next/image'
import { PageIntro } from '@/components/PageIntro'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { getSiteSettings } from '@/lib/queries'
import { imageUrl } from '@/lib/sanity'

export const revalidate = 60

export default async function AboutPage() {
  const settings = await getSiteSettings()
  const aboutImage = imageUrl(settings.aboutImage, 1200, 1400) || '/images/detail-01.jpg'

  return (
    <main>
      <PageIntro eyebrow="Sobre F2" title="Un equipo para contar tu historia" />

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div className="relative aspect-[4/5] overflow-hidden bg-line">
          <Image
            src={aboutImage}
            alt="F2 Fotografía"
            fill
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="object-cover"
            priority
          />
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-accent">14 años de experiencia</p>
          <h1 className="mt-4 font-serif text-4xl leading-tight text-ink md:text-6xl">{settings.aboutTitle}</h1>
          <p className="mt-7 text-base leading-8 text-muted">{settings.aboutText}</p>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <div className="border border-line bg-white p-6 text-center">
              <p className="font-serif text-4xl text-ink">6</p>
              <p className="mt-2 text-xs uppercase tracking-[0.18em] text-muted">Personas</p>
            </div>
            <div className="border border-line bg-white p-6 text-center">
              <p className="font-serif text-4xl text-ink">14</p>
              <p className="mt-2 text-xs uppercase tracking-[0.18em] text-muted">Años</p>
            </div>
            <div className="border border-line bg-white p-6 text-center">
              <p className="font-serif text-4xl text-ink">5</p>
              <p className="mt-2 text-xs uppercase tracking-[0.18em] text-muted">Ciudades</p>
            </div>
          </div>

          <div className="mt-10">
            <WhatsAppButton>Cotizar mi boda</WhatsAppButton>
          </div>
        </div>
      </section>
    </main>
  )
}
