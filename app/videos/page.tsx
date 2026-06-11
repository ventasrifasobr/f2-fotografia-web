import { PageIntro } from '@/components/PageIntro'
import { VideoCard } from '@/components/VideoCard'
import { getVideos } from '@/lib/queries'

export const revalidate = 60

export default async function VideosPage() {
  const videos = await getVideos()

  return (
    <main>
      <PageIntro
        eyebrow="Videos"
        title="Reels y highlights"
        text="Una mirada en movimiento a las bodas, sesiones y momentos especiales capturados por F2 Fotografía."
      />

      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8">
        {videos.length ? (
          <div className="grid gap-8 md:grid-cols-2">
            {videos.map((video) => (
              <VideoCard key={video._id} video={video} />
            ))}
          </div>
        ) : (
          <div className="mx-auto max-w-2xl border border-line bg-white p-10 text-center">
            <p className="font-serif text-3xl text-ink">Próximamente</p>
            <p className="mt-4 text-sm leading-7 text-muted">
              Aquí aparecerán tus reels y highlights cuando agregues los links de YouTube desde el panel de Sanity.
            </p>
          </div>
        )}
      </section>
    </main>
  )
}
