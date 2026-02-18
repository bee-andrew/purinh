import { createClient } from "@/lib/supabase/server"
import { notFound } from "next/navigation"
import Image from "next/image"
import type { Metadata } from "next"
import type { Article } from "@/lib/types"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const supabase = await createClient()
  const { data: article } = await supabase
    .from("articles")
    .select("title, excerpt, cover_image")
    .eq("slug", slug)
    .eq("status", "published")
    .single()

  if (!article) return { title: "Bai viet khong ton tai" }

  return {
    title: article.title,
    description: article.excerpt || undefined,
    openGraph: {
      images: article.cover_image ? [article.cover_image] : undefined,
    },
  }
}

export default async function ArticleDetailPage({ params }: Props) {
  const { slug } = await params
  const supabase = await createClient()

  const { data: article } = await supabase
    .from("articles")
    .select("*, category:categories(*)")
    .eq("slug", slug)
    .eq("status", "published")
    .single()

  if (!article) notFound()

  const typedArticle = article as Article

  const date = typedArticle.published_at
    ? new Date(typedArticle.published_at).toLocaleDateString("vi-VN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : null

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 lg:px-8">
      <Link
        href="/bai-viet"
        className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Quay lai danh sach bai viet
      </Link>

      {typedArticle.cover_image && (
        <div className="relative mb-8 aspect-[16/9] overflow-hidden rounded-lg">
          <Image
            src={typedArticle.cover_image}
            alt={typedArticle.title}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 768px"
          />
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        {typedArticle.category && (
          <Badge variant="secondary">{typedArticle.category.name}</Badge>
        )}
        {date && (
          <span className="text-sm text-muted-foreground">{date}</span>
        )}
      </div>

      <h1 className="mt-4 text-balance font-serif text-3xl font-bold leading-tight text-foreground md:text-4xl">
        {typedArticle.title}
      </h1>

      {typedArticle.excerpt && (
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          {typedArticle.excerpt}
        </p>
      )}

      <div className="prose-custom mt-8">
        <div
          className="leading-relaxed text-foreground/90 [&>p]:mb-4"
          dangerouslySetInnerHTML={{ __html: typedArticle.content }}
        />
      </div>
    </article>
  )
}
