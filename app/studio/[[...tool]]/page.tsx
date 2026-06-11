import { isSanityConfigured } from '@/lib/sanity'
import StudioClient from './StudioClient'

export const dynamic = 'force-static'

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <main className="mx-auto max-w-3xl px-5 py-20 text-center">
        <h1 className="font-serif text-5xl text-ink">Configura Sanity</h1>
        <p className="mt-5 leading-8 text-muted">
          Para activar el panel, crea tu proyecto de Sanity y coloca los datos en el archivo .env.local.
          Mientras tanto, la página funciona con contenido de muestra.
        </p>
      </main>
    )
  }

  return <StudioClient />
}