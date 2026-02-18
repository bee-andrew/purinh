import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const limit = Math.min(parseInt(searchParams.get("limit") || "10"), 50)
  const offset = parseInt(searchParams.get("offset") || "0")

  const supabase = await createClient()

  const { data, count, error } = await supabase
    .from("videos")
    .select("id, title, slug, description, youtube_id, thumbnail_url, published_at, category:categories(id, name, slug)", {
      count: "exact",
    })
    .eq("status", "published")
    .order("published_at", { ascending: false })
    .range(offset, offset + limit - 1)

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({
    videos: data,
    total: count,
    limit,
    offset,
  })
}
