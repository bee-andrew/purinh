import { createClient } from "@/lib/supabase/server"
import { ArticleForm } from "@/components/admin/article-form"
import type { Category } from "@/lib/types"

export default async function NewArticlePage() {
  const supabase = await createClient()
  const { data: categories } = await supabase
    .from("categories")
    .select("*")
    .order("name")

  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-foreground">
        Tao bai viet moi
      </h1>
      <p className="mt-1 text-muted-foreground">
        Dien thong tin ben duoi de tao bai viet moi.
      </p>
      <div className="mt-8">
        <ArticleForm categories={(categories || []) as Category[]} />
      </div>
    </div>
  )
}
