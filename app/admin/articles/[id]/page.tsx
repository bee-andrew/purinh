import { createClient } from "@/lib/supabase/server"
import { notFound } from "next/navigation"
import { ArticleForm } from "@/components/admin/article-form"
import type { Article, Category } from "@/lib/types"

interface Props {
  params: Promise<{ id: string }>
}

export default async function EditArticlePage({ params }: Props) {
  const { id } = await params
  const supabase = await createClient()

  const [articleRes, categoriesRes] = await Promise.all([
    supabase.from("articles").select("*").eq("id", id).single(),
    supabase.from("categories").select("*").order("name"),
  ])

  if (!articleRes.data) notFound()

  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-foreground">
        Chinh sua bai viet
      </h1>
      <p className="mt-1 text-muted-foreground">
        Cap nhat thong tin bai viet.
      </p>
      <div className="mt-8">
        <ArticleForm
          article={articleRes.data as Article}
          categories={(categoriesRes.data || []) as Category[]}
        />
      </div>
    </div>
  )
}
