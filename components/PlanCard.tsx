import type { WeddingPlan } from '@/lib/types'
import { WhatsAppButton } from './WhatsAppButton'

type PlanCardProps = {
  plan: WeddingPlan
}

export function PlanCard({ plan }: PlanCardProps) {
  const message = `Hola, vi la página de F2 Fotografía y me interesa cotizar el ${plan.name}.\n\nFecha de mi boda:\nCiudad:\nLugar del evento:`

  return (
    <article className="flex h-full flex-col border border-line bg-white p-8">
      <p className="text-xs uppercase tracking-[0.25em] text-accent">Plan de boda</p>
      <h3 className="mt-4 font-serif text-4xl text-ink">{plan.name}</h3>
      <p className="mt-5 text-sm leading-7 text-muted">{plan.description}</p>

      <div className="my-8 h-px bg-line" />

      <ul className="flex flex-1 flex-col gap-3 text-sm leading-6 text-ink">
        {plan.includes.map((item) => (
          <li key={item} className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <WhatsAppButton message={message} className="mt-8 w-full">
        Solicitar cotización
      </WhatsAppButton>
    </article>
  )
}
