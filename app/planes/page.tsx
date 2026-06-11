import { PageIntro } from '@/components/PageIntro'
import { PlanCard } from '@/components/PlanCard'
import { getPlans } from '@/lib/queries'

export const revalidate = 60

export default async function PlansPage() {
  const plans = await getPlans()

  return (
    <main>
      <PageIntro
        eyebrow="Planes de boda"
        title="Coberturas para tu boda"
        text="Los precios no se muestran en la página porque cada cotización se personaliza de acuerdo con temporada, ciudad, fecha y necesidades de cada pareja."
      />

      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <PlanCard key={plan._id} plan={plan} />
          ))}
        </div>
      </section>
    </main>
  )
}
