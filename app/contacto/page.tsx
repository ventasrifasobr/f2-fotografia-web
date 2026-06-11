import { PageIntro } from '@/components/PageIntro'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { getSiteSettings } from '@/lib/queries'

export const revalidate = 60

export default async function ContactPage() {
  const settings = await getSiteSettings()

  return (
    <main>
      <PageIntro
        eyebrow="Contacto"
        title="Cotiza tu boda"
        text="Cuéntanos la fecha, ciudad y tipo de cobertura que buscas. Te responderemos por WhatsApp para revisar disponibilidad y ayudarte a elegir el plan ideal."
      />

      <section className="mx-auto max-w-5xl px-5 pb-20 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="border border-line bg-white p-8">
            <p className="text-xs uppercase tracking-[0.25em] text-accent">WhatsApp</p>
            <p className="mt-4 font-serif text-4xl text-ink">644 248 4484</p>
            <div className="mt-8">
              <WhatsAppButton>Enviar mensaje</WhatsAppButton>
            </div>
          </div>

          <div className="border border-line bg-white p-8">
            <p className="text-xs uppercase tracking-[0.25em] text-accent">Instagram</p>
            <p className="mt-4 font-serif text-4xl text-ink">@{settings.instagram}</p>
            <a
              href={`https://instagram.com/${settings.instagram}`}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex rounded-full border border-ink px-6 py-3 text-sm font-medium tracking-wide text-ink transition hover:bg-ink hover:text-white"
            >
              Ver Instagram
            </a>
          </div>
        </div>

        <div className="mt-6 border border-line bg-white p-8 text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-accent">Zonas de trabajo</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {settings.cities.map((city) => (
              <span key={city} className="rounded-full border border-line px-5 py-2 text-sm text-muted">
                {city}
              </span>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
