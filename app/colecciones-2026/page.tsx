import type { Metadata } from 'next'
import { WhatsAppButton } from '@/components/WhatsAppButton'

export const metadata: Metadata = {
  title: 'Colecciones de boda 2026 | F2 Fotografía',
  description:
    'Colecciones privadas de fotografía y video para bodas 2026 de F2 Fotografía.'
}

const collections = [
  {
    name: 'Colección Esencial',
    category: 'Fotografía de boda',
    description:
      'Una cobertura pensada para conservar los momentos principales de tu día: preparación, ceremonia, sesión de pareja, familia y recepción.',
    cashPrice: '$20,900 MXN',
    paymentPrice: '$23,900 MXN',
    highlight: false,
    coverage: ['Getting Ready básico', 'Sesión con novios', 'Sesión familiar', 'Ceremonia', 'Recepción'],
    delivery: [
      'Galería digital privada',
      '400 a 600 fotografías editadas en alta resolución',
      'Memoria USB personalizada',
      '80 fotografías impresas 5x7',
      '1 ampliación 16x20'
    ],
    ideal:
      'Para parejas que buscan una cobertura completa, elegante y profesional, sin agregar sesiones previas ni video.'
  },
  {
    name: 'Colección Memoria',
    category: 'Fotografía completa + sesión previa',
    description:
      'Una experiencia más completa para parejas que desean documentar no solo el día de la boda, sino también una sesión previa que forme parte de su historia.',
    cashPrice: '$27,900 MXN',
    paymentPrice: '$31,900 MXN',
    highlight: true,
    coverage: [
      'Getting Ready',
      'Sesión con novios',
      'Sesión familiar',
      'Ceremonia',
      'Recepción',
      'Sesión Save the Date o sesión previa'
    ],
    delivery: [
      'Galería digital privada',
      '600 a 800 fotografías editadas en alta resolución',
      'Memoria USB personalizada',
      'Estuche en madera personalizado',
      '100 fotografías impresas 5x7',
      '2 ampliaciones 11x14',
      '1 ampliación 20x24'
    ],
    ideal:
      'Para parejas que desean una cobertura más completa, con sesión previa y entrega física personalizada.'
  },
  {
    name: 'Colección Film',
    category: 'Fotografía + video',
    description:
      'La cobertura más completa para conservar tu boda en fotografía y video, con una narrativa visual más emocional y cinematográfica.',
    cashPrice: '$39,900 MXN',
    paymentPrice: '$44,900 MXN',
    highlight: false,
    coverage: [
      'Cobertura completa de fotografía y video',
      'Getting Ready',
      'Sesión con novios',
      'Sesión familiar',
      'Ceremonia',
      'Recepción',
      'Sesión Save the Date'
    ],
    delivery: [
      'Galería digital privada',
      '800 a 1,000 fotografías editadas en alta resolución',
      'Memoria USB personalizada',
      'Estuche en madera personalizado',
      '100 fotografías impresas 5x7',
      '2 ampliaciones 11x14',
      '1 ampliación 20x30',
      'Photobook / Wedding Book con diseño personalizado',
      'Teaser / Reel cinematográfico de 3 a 5 minutos',
      'Video resumen / cortometraje de 30 a 45 minutos'
    ],
    ideal:
      'Para parejas que desean revivir su boda completa en fotografía y video, conservando momentos, voces, ambiente y emociones del día.'
  }
]

const addOns = [
  ['Save the Date adicional', '$5,000 MXN'],
  ['Boda civil', '$8,000 MXN'],
  ['Bridal Shower', '$3,500 MXN'],
  ['Hora extra de fotografía', '$2,500 MXN'],
  ['Hora extra de fotografía + video', '$4,000 MXN'],
  ['Drone', '$5,000 MXN']
]

const conditions = [
  {
    title: 'Reserva de fecha',
    text: 'Para reservar se requiere anticipo de $5,000 MXN, firma de contrato y confirmación de fecha, ciudad y lugar del evento. La fecha queda formalmente apartada únicamente al cubrir el anticipo y firmar contrato.'
  },
  {
    title: 'Liquidación',
    text: 'El pago restante deberá quedar liquidado a más tardar 15 días antes del evento. En caso de elegir facilidad de pago, el calendario se acuerda al momento de la reserva.'
  },
  {
    title: 'Entrega fotográfica',
    text: 'La cantidad final de fotografías puede variar según duración, logística y momentos desarrollados durante el evento. Todas las imágenes entregadas pasan por selección, edición de luz, color y retoque natural.'
  },
  {
    title: 'Locaciones y logística',
    text: 'Las locaciones son seleccionadas y reservadas por el cliente. F2 puede sugerir lugares adecuados según estilo, horario, luz y logística. Las bodas fuera de Ciudad Obregón pueden requerir viáticos o ajuste de cobertura.'
  }
]

const faqs = [
  [
    '¿Puedo personalizar una colección?',
    'Sí. Las colecciones pueden ajustarse según necesidades de la pareja, duración del evento, ciudad, locaciones o servicios adicionales.'
  ],
  [
    '¿Cuántas fotografías recibiré?',
    'Cada colección incluye una cantidad aproximada de fotografías editadas. La entrega final puede variar según duración, momentos desarrollados y logística del día.'
  ],
  [
    '¿Entregan todas las fotos tomadas?',
    'No. Se entrega una selección final editada profesionalmente para cuidar calidad, evitar duplicados, errores técnicos o fotografías que no favorezcan la narrativa del evento.'
  ],
  [
    '¿Hacen video completo de ceremonia o recepción?',
    'La Colección Film incluye teaser y video resumen/cortometraje. Cualquier cobertura adicional de video completo puede cotizarse por separado.'
  ]
]

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-xs uppercase tracking-[0.28em] text-accent">{eyebrow}</p>
      <h2 className="mt-4 font-serif text-4xl leading-tight text-ink md:text-6xl">{title}</h2>
      {text ? <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-muted">{text}</p> : null}
    </div>
  )
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 space-y-3 text-sm leading-6 text-ink">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export default function Colecciones2026Page() {
  const generalMessage =
    'Hola, vi las colecciones de boda 2026 de F2 Fotografía.\n\nFecha de mi boda:\nCiudad:\nLugar del evento:\nColección de interés:'

  return (
    <main>
      <section className="relative overflow-hidden border-b border-line bg-ink text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="mx-auto h-full max-w-7xl bg-[radial-gradient(circle_at_top,#ffffff_0,transparent_38%)]" />
        </div>
        <div className="relative mx-auto max-w-5xl px-5 py-20 text-center lg:px-8 lg:py-28">
          <p className="text-xs uppercase tracking-[0.32em] text-accent">Propuesta privada</p>
          <h1 className="mt-5 font-serif text-5xl leading-tight md:text-7xl">Colecciones de boda 2026</h1>
          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-white/75">
            Fotografía y video para parejas que buscan una memoria visual elegante, natural y atemporal.
            Cada colección está diseñada para documentar los momentos más importantes de tu boda con una
            mirada cuidada, estética y emocional.
          </p>
          <WhatsAppButton message={generalMessage} className="mt-9" variant="light">
            Consultar disponibilidad
          </WhatsAppButton>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-16 text-center lg:px-8 lg:py-24">
        <p className="text-xs uppercase tracking-[0.28em] text-accent">F2 Wedding Experience</p>
        <h2 className="mt-4 font-serif text-4xl leading-tight text-ink md:text-6xl">
          Tu boda no es solo un evento.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted">
          Es una historia construida por momentos, personas, detalles y emociones que merecen conservarse
          con intención. En F2 documentamos cada boda desde una visión natural y elegante, cuidando la luz,
          la composición, los momentos reales y la entrega final de tus recuerdos.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-10 lg:px-8">
        <div className="grid gap-8">
          {collections.map((collection, index) => {
            const message = `Hola, vi las colecciones de boda 2026 de F2 Fotografía y me interesa la ${collection.name}.\n\nFecha de mi boda:\nCiudad:\nLugar del evento:`

            return (
              <article
                key={collection.name}
                className={`grid gap-8 border bg-white p-6 md:p-10 lg:grid-cols-[0.9fr_1.1fr] ${
                  collection.highlight ? 'border-accent shadow-sm' : 'border-line'
                }`}
              >
                <div className="flex flex-col justify-between gap-8">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <p className="text-xs uppercase tracking-[0.25em] text-accent">Colección {index + 1}</p>
                      {collection.highlight ? (
                        <span className="rounded-full bg-accent/15 px-4 py-1 text-xs uppercase tracking-[0.18em] text-accent">
                          Recomendada
                        </span>
                      ) : null}
                    </div>
                    <h3 className="mt-4 font-serif text-4xl leading-tight text-ink md:text-5xl">
                      {collection.name}
                    </h3>
                    <p className="mt-3 text-sm uppercase tracking-[0.18em] text-muted">{collection.category}</p>
                    <p className="mt-6 text-base leading-8 text-muted">{collection.description}</p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="border border-line bg-paper p-5">
                      <p className="text-xs uppercase tracking-[0.2em] text-muted">Pago de contado</p>
                      <p className="mt-3 font-serif text-4xl text-ink">{collection.cashPrice}</p>
                    </div>
                    <div className="border border-line bg-paper p-5">
                      <p className="text-xs uppercase tracking-[0.2em] text-muted">Facilidad de pago</p>
                      <p className="mt-3 font-serif text-4xl text-ink">{collection.paymentPrice}</p>
                    </div>
                  </div>

                  <WhatsAppButton message={message} className="w-full sm:w-fit">
                    Solicitar {collection.name}
                  </WhatsAppButton>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  <div className="border border-line p-6">
                    <h4 className="font-serif text-2xl text-ink">Cobertura incluida</h4>
                    <BulletList items={collection.coverage} />
                  </div>
                  <div className="border border-line p-6">
                    <h4 className="font-serif text-2xl text-ink">Entrega</h4>
                    <BulletList items={collection.delivery} />
                  </div>
                  <div className="border border-line bg-paper p-6 md:col-span-2 lg:col-span-1 xl:col-span-2">
                    <h4 className="font-serif text-2xl text-ink">Ideal para</h4>
                    <p className="mt-4 text-sm leading-7 text-muted">{collection.ideal}</p>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
        <SectionHeading
          eyebrow="Servicios adicionales"
          title="Agrega cobertura según la logística de tu boda"
          text="Estos servicios pueden integrarse a cualquiera de las colecciones, de acuerdo con fecha, ciudad, horarios y necesidades específicas de la pareja."
        />
        <div className="mx-auto mt-12 grid max-w-4xl gap-3">
          {addOns.map(([service, price]) => (
            <div key={service} className="flex items-center justify-between border border-line bg-white px-5 py-4">
              <span className="text-sm text-ink">{service}</span>
              <span className="font-serif text-2xl text-ink">{price}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-white">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
          <SectionHeading
            eyebrow="Condiciones"
            title="Reserva, pagos y entrega"
            text="Estos puntos nos ayudan a cuidar la logística, la fecha y la calidad final de cada cobertura."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {conditions.map((condition) => (
              <div key={condition.title} className="border border-line bg-paper p-6">
                <h3 className="font-serif text-3xl text-ink">{condition.title}</h3>
                <p className="mt-4 text-sm leading-7 text-muted">{condition.text}</p>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-10 max-w-3xl text-center text-sm leading-7 text-muted">
            No se entregan fotografías sin edición ni archivos descartados del proceso de selección.
            Los productos físicos como impresiones, ampliaciones, USB, estuches o photobook pueden requerir
            tiempo adicional de producción.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-16 lg:px-8 lg:py-24">
        <SectionHeading eyebrow="Preguntas frecuentes" title="Antes de reservar" />
        <div className="mt-12 divide-y divide-line border-y border-line bg-white">
          {faqs.map(([question, answer]) => (
            <details key={question} className="group p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-serif text-2xl text-ink">
                {question}
                <span className="text-xl text-accent transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-muted">{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 pb-20 text-center lg:px-8 lg:pb-28">
        <div className="border border-line bg-ink px-6 py-14 text-white md:px-12">
          <p className="text-xs uppercase tracking-[0.28em] text-accent">Hablemos de tu boda</p>
          <h2 className="mt-4 font-serif text-4xl leading-tight md:text-6xl">¿Listos para documentar su historia?</h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/75">
            Cuéntanos la fecha de tu boda, ciudad, lugar del evento y la colección que más se acerca a lo
            que están buscando. Revisaremos disponibilidad y te ayudaremos a elegir la cobertura más adecuada.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <WhatsAppButton message={generalMessage} variant="light">
              Consultar disponibilidad por WhatsApp
            </WhatsAppButton>
            <a
              href="/galerias"
              className="inline-flex items-center justify-center rounded-full border border-white/50 px-6 py-3 text-sm font-medium tracking-wide text-white transition hover:bg-white hover:text-ink"
            >
              Ver galería de bodas
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
