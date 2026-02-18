import { createClient } from "@/lib/supabase/server"
import type { MetadataRoute } from "next"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://purinh.vn"
  const supabase = await createClient()

  const [articlesRes, videosRes] = await Promise.all([
    supabase
      .from("articles")
      .select("slug, updated_at")
      .eq("status", "published"),
    supabase
      .from("videos")
      .select("slug, updated_at")
      .eq("status", "published"),
  ])

  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "daily", priority: 1 },
    { url: `${baseUrl}/bai-viet`, lastModified: new Date(), changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/tv`, lastModified: new Date(), changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/gioi-thieu`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/lien-he`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
  ]

  const articlePages: MetadataRoute.Sitemap = (articlesRes.data || []).map(
    (article) => ({
      url: `${baseUrl}/bai-viet/${article.slug}`,
      lastModified: new Date(article.updated_at),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })
  )

  const videoPages: MetadataRoute.Sitemap = (videosRes.data || []).map(
    (video) => ({
      url: `${baseUrl}/tv/${video.slug}`,
      lastModified: new Date(video.updated_at),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })
  )

  return [...staticPages, ...articlePages, ...videoPages]
}
