import { createClient } from "@/lib/supabase/server"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import type { Video } from "@/lib/types"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const supabase = await createClient()
  const { data: video } = await supabase
    .from("videos")
    .select("title, description")
    .eq("slug", slug)
    .eq("status", "published")
    .single()

  if (!video) return { title: "Video khong ton tai" }

  return {
    title: video.title,
    description: video.description || undefined,
  }
}

export default async function VideoDetailPage({ params }: Props) {
  const { slug } = await params
  const supabase = await createClient()

  const { data: video } = await supabase
    .from("videos")
    .select("*, category:categories(*)")
    .eq("slug", slug)
    .eq("status", "published")
    .single()

  if (!video) notFound()

  const typedVideo = video as Video

  const date = typedVideo.published_at
    ? new Date(typedVideo.published_at).toLocaleDateString("vi-VN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : null

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 lg:px-8">
      <Link
        href="/tv"
        className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Quay lai Pu Rinh TV
      </Link>

      <div className="aspect-video w-full overflow-hidden rounded-lg bg-foreground/5">
        <iframe
          src={`https://www.youtube.com/embed/${typedVideo.youtube_id}?rel=0`}
          title={typedVideo.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="h-full w-full"
        />
      </div>

      <div className="mt-6">
        <div className="flex flex-wrap items-center gap-3">
          {typedVideo.category && (
            <Badge variant="secondary">{typedVideo.category.name}</Badge>
          )}
          {date && (
            <span className="text-sm text-muted-foreground">{date}</span>
          )}
        </div>
        <h1 className="mt-3 font-serif text-3xl font-bold text-foreground md:text-4xl">
          {typedVideo.title}
        </h1>
        {typedVideo.description && (
          <p className="mt-4 leading-relaxed text-muted-foreground">
            {typedVideo.description}
          </p>
        )}
      </div>
    </div>
  )
}
