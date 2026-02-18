import { createClient } from "@/lib/supabase/server"
import { ArticleCard } from "@/components/article-card"
import type { Metadata } from "next"
import type { Article } from "@/lib/types"

export const metadata: Metadata = {
  title: "Bai viet",
  description:
    "Doc nhung bai viet ve van hoa, cuoc song va con nguoi vung cao Viet Nam.",
}

export default async function ArticlesPage() {
  const supabase = await createClient()

  const { data: articles } = await supabase
    .from("articles")
    .select("*, category:categories(*)")
    .eq("status", "published")
    .order("published_at", { ascending: false })

  const typedArticles = (articles || []) as Article[]

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <div className="mb-10">
        <h1 className="font-serif text-4xl font-bold text-foreground">
          Bai viet
        </h1>
        <p className="mt-2 max-w-xl text-muted-foreground">
          Nhung cau chuyen chan thuc ve van hoa, con nguoi va thien nhien vung
          cao.
        </p>
      </div>

      {typedArticles.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {typedArticles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <p className="py-20 text-center text-muted-foreground">
          Chua co bai viet nao duoc dang.
        </p>
      )}
    </div>
  )
}
