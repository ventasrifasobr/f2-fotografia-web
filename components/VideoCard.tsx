import type { Video } from '@/lib/types'
import { getYouTubeEmbedUrl } from '@/lib/video'

type VideoCardProps = {
  video: Video
}

export function VideoCard({ video }: VideoCardProps) {
  const embedUrl = getYouTubeEmbedUrl(video.videoUrl)
  const subtitle = [video.type, video.couple, video.city].filter(Boolean).join(' · ')

  return (
    <article className="overflow-hidden border border-line bg-white">
      <div className="aspect-video bg-line">
        {embedUrl ? (
          <iframe
            src={embedUrl}
            title={video.title}
            className="h-full w-full"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : null}
      </div>
      <div className="p-5 text-center">
        <h3 className="font-serif text-2xl text-ink">{video.title}</h3>
        {subtitle ? <p className="mt-2 text-xs uppercase tracking-[0.18em] text-muted">{subtitle}</p> : null}
      </div>
    </article>
  )
}
