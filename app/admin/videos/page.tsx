import { createClient } from "@/lib/supabase/server"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus } from "lucide-react"
import type { Video } from "@/lib/types"
import { DeleteButton } from "@/components/admin/delete-button"

export default async function AdminVideosPage() {
  const supabase = await createClient()

  const { data: videos } = await supabase
    .from("videos")
    .select("*, category:categories(name)")
    .order("created_at", { ascending: false })

  const typedVideos = (videos || []) as Video[]

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl font-bold text-foreground">
            Videos
          </h1>
          <p className="mt-1 text-muted-foreground">
            Quan ly video tren Pu Rinh TV
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/videos/new">
            <Plus className="mr-2 h-4 w-4" /> Them video
          </Link>
        </Button>
      </div>

      <div className="mt-8 overflow-hidden rounded-lg border border-border">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                Tieu de
              </th>
              <th className="hidden px-4 py-3 text-left text-sm font-medium text-muted-foreground md:table-cell">
                YouTube ID
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                Trang thai
              </th>
              <th className="px-4 py-3 text-right text-sm font-medium text-muted-foreground">
                Hanh dong
              </th>
            </tr>
          </thead>
          <tbody>
            {typedVideos.map((video) => (
              <tr
                key={video.id}
                className="border-b border-border last:border-0"
              >
                <td className="px-4 py-3">
                  <p className="font-medium text-foreground">{video.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {video.category?.name || "—"}
                  </p>
                </td>
                <td className="hidden px-4 py-3 md:table-cell">
                  <code className="rounded bg-muted px-1.5 py-0.5 text-xs text-muted-foreground">
                    {video.youtube_id}
                  </code>
                </td>
                <td className="px-4 py-3">
                  <Badge
                    variant={
                      video.status === "published" ? "default" : "secondary"
                    }
                  >
                    {video.status === "published" ? "Da dang" : "Nhap"}
                  </Badge>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button variant="ghost" size="sm" asChild>
                      <Link href={`/admin/videos/${video.id}`}>Sua</Link>
                    </Button>
                    <DeleteButton
                      id={video.id}
                      table="videos"
                      label="Xoa"
                    />
                  </div>
                </td>
              </tr>
            ))}
            {typedVideos.length === 0 && (
              <tr>
                <td
                  colSpan={4}
                  className="px-4 py-8 text-center text-muted-foreground"
                >
                  Chua co video nao.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
