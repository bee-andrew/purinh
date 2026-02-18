import Link from "next/link"
import Image from "next/image"
import type { Video } from "@/lib/types"
import { Badge } from "@/components/ui/badge"
import { Play } from "lucide-react"

interface VideoCardProps {
  video: Video
}

export function VideoCard({ video }: VideoCardProps) {
  const thumbnail =
    video.thumbnail_url || `https://img.youtube.com/vi/${video.youtube_id}/hqdefault.jpg`

  const date = video.published_at
    ? new Date(video.published_at).toLocaleDateString("vi-VN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : null

  return (
    <Link
      href={`/tv/${video.slug}`}
      className="group block overflow-hidden rounded-lg border border-border bg-card transition-shadow hover:shadow-md"
    >
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={thumbnail}
          alt={video.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-foreground/10 transition-colors group-hover:bg-foreground/20">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/90 text-primary-foreground shadow-lg">
            <Play className="h-6 w-6 fill-current" />
          </div>
        </div>
      </div>
      <div className="p-4">
        {video.category && (
          <Badge variant="secondary" className="mb-2">
            {video.category.name}
          </Badge>
        )}
        <h3 className="font-serif text-lg font-bold leading-tight text-card-foreground group-hover:text-primary">
          {video.title}
        </h3>
        {video.description && (
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {video.description}
          </p>
        )}
        {date && <p className="mt-3 text-xs text-muted-foreground">{date}</p>}
      </div>
    </Link>
  )
}
