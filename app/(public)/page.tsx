import { createClient } from "@/lib/supabase/server"
import { HeroSection } from "@/components/hero-section"
import { ArticleCard } from "@/components/article-card"
import { VideoCard } from "@/components/video-card"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { Article, Video } from "@/lib/types"

export default async function HomePage() {
  const supabase = await createClient()

  const { data: articles } = await supabase
    .from("articles")
    .select("*, category:categories(*)")
    .eq("status", "published")
    .order("published_at", { ascending: false })
    .limit(4)

  const { data: videos } = await supabase
    .from("videos")
    .select("*, category:categories(*)")
    .eq("status", "published")
    .order("published_at", { ascending: false })
    .limit(3)

  const typedArticles = (articles || []) as Article[]
  const typedVideos = (videos || []) as Video[]
  const featuredArticle = typedArticles[0]
  const restArticles = typedArticles.slice(1)

  return (
    <>
      <HeroSection />

      {/* Latest articles */}
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="font-serif text-3xl font-bold text-foreground">
              Bai viet moi nhat
            </h2>
            <p className="mt-1 text-muted-foreground">
              Nhung cau chuyen moi duoc cap nhat
            </p>
          </div>
          <Link
            href="/bai-viet"
            className="hidden items-center gap-1 text-sm font-medium text-primary hover:underline md:flex"
          >
            Xem tat ca <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {typedArticles.length > 0 ? (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredArticle && (
              <div className="md:col-span-2">
                <ArticleCard article={featuredArticle} featured />
              </div>
            )}
            {restArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <p className="mt-8 text-center text-muted-foreground">
            Chua co bai viet nao.
          </p>
        )}

        <Link
          href="/bai-viet"
          className="mt-6 flex items-center justify-center gap-1 text-sm font-medium text-primary hover:underline md:hidden"
        >
          Xem tat ca bai viet <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      {/* Latest videos */}
      <section className="border-t border-border bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="font-serif text-3xl font-bold text-foreground">
                Pu Rinh TV
              </h2>
              <p className="mt-1 text-muted-foreground">
                Video moi tu kenh truyen thong vung cao
              </p>
            </div>
            <Link
              href="/tv"
              className="hidden items-center gap-1 text-sm font-medium text-primary hover:underline md:flex"
            >
              Xem tat ca <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {typedVideos.length > 0 ? (
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {typedVideos.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
          ) : (
            <p className="mt-8 text-center text-muted-foreground">
              Chua co video nao.
            </p>
          )}

          <Link
            href="/tv"
            className="mt-6 flex items-center justify-center gap-1 text-sm font-medium text-primary hover:underline md:hidden"
          >
            Xem tat ca video <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 text-center lg:px-8">
        <h2 className="font-serif text-3xl font-bold text-foreground">
          Cung chia se cau chuyen vung cao
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-muted-foreground">
          Hay cung chung toi giu gin va phat huy nhung gia tri van hoa tot dep
          cua cong dong cac dan toc vung cao Viet Nam.
        </p>
        <Link
          href="/lien-he"
          className="mt-6 inline-flex items-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Lien he voi chung toi
        </Link>
      </section>
    </>
  )
}
