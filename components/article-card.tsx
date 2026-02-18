import Link from "next/link"
import Image from "next/image"
import type { Article } from "@/lib/types"
import { Badge } from "@/components/ui/badge"

interface ArticleCardProps {
  article: Article
  featured?: boolean
}

export function ArticleCard({ article, featured = false }: ArticleCardProps) {
  const date = article.published_at
    ? new Date(article.published_at).toLocaleDateString("vi-VN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : null

  return (
    <Link
      href={`/bai-viet/${article.slug}`}
      className="group block overflow-hidden rounded-lg border border-border bg-card transition-shadow hover:shadow-md"
    >
      {article.cover_image && (
        <div className={`relative overflow-hidden ${featured ? "aspect-[16/9]" : "aspect-[3/2]"}`}>
          <Image
            src={article.cover_image}
            alt={article.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes={featured ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 100vw, 33vw"}
          />
        </div>
      )}
      <div className="p-4">
        {article.category && (
          <Badge variant="secondary" className="mb-2">
            {article.category.name}
          </Badge>
        )}
        <h3
          className={`font-serif font-bold leading-tight text-card-foreground group-hover:text-primary ${
            featured ? "text-2xl" : "text-lg"
          }`}
        >
          {article.title}
        </h3>
        {article.excerpt && (
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {article.excerpt}
          </p>
        )}
        {date && (
          <p className="mt-3 text-xs text-muted-foreground">{date}</p>
        )}
      </div>
    </Link>
  )
}
