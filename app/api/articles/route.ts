import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const limit = Math.min(parseInt(searchParams.get("limit") || "10"), 50)
  const offset = parseInt(searchParams.get("offset") || "0")
  const category = searchParams.get("category")

  const supabase = await createClient()

  let query = supabase
    .from("articles")
    .select("id, title, slug, excerpt, cover_image, published_at, category:categories(id, name, slug)", {
      count: "exact",
    })
    .eq("status", "published")
    .order("published_at", { ascending: false })
    .range(offset, offset + limit - 1)

  if (category) {
    const { data: cat } = await supabase
      .from("categories")
      .select("id")
      .eq("slug", category)
      .single()
    if (cat) {
      query = query.eq("category_id", cat.id)
    }
  }

  const { data, count, error } = await query

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({
    articles: data,
    total: count,
    limit,
    offset,
  })
}
