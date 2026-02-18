import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, Video, FolderOpen } from "lucide-react"

export default async function AdminDashboardPage() {
  const supabase = await createClient()

  const [articlesRes, videosRes, categoriesRes] = await Promise.all([
    supabase.from("articles").select("id", { count: "exact", head: true }),
    supabase.from("videos").select("id", { count: "exact", head: true }),
    supabase.from("categories").select("id", { count: "exact", head: true }),
  ])

  const [publishedRes, draftArticlesRes] = await Promise.all([
    supabase
      .from("articles")
      .select("id", { count: "exact", head: true })
      .eq("status", "published"),
    supabase
      .from("articles")
      .select("id", { count: "exact", head: true })
      .eq("status", "draft"),
  ])

  const stats = [
    {
      label: "Tong bai viet",
      value: articlesRes.count ?? 0,
      icon: FileText,
      detail: `${publishedRes.count ?? 0} da dang, ${draftArticlesRes.count ?? 0} nhap`,
    },
    {
      label: "Tong video",
      value: videosRes.count ?? 0,
      icon: Video,
      detail: "Tren Pu Rinh TV",
    },
    {
      label: "Danh muc",
      value: categoriesRes.count ?? 0,
      icon: FolderOpen,
      detail: "Phan loai noi dung",
    },
  ]

  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-foreground">
        Tong quan
      </h1>
      <p className="mt-1 text-muted-foreground">
        Chao mung den voi trang quan tri Pu Rinh.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.label}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">
                {stat.value}
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                {stat.detail}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
