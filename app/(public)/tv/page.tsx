import { createClient } from "@/lib/supabase/server"
import { VideoCard } from "@/components/video-card"
import type { Metadata } from "next"
import type { Video } from "@/lib/types"

export const metadata: Metadata = {
  title: "Pu Rinh TV",
  description:
    "Xem video ve van hoa, cuoc song vung cao Viet Nam tren kenh Pu Rinh TV.",
}

export default async function TVPage() {
  const supabase = await createClient()

  const { data: videos } = await supabase
    .from("videos")
    .select("*, category:categories(*)")
    .eq("status", "published")
    .order("published_at", { ascending: false })

  const typedVideos = (videos || []) as Video[]

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <div className="mb-10">
        <h1 className="font-serif text-4xl font-bold text-foreground">
          Pu Rinh TV
        </h1>
        <p className="mt-2 max-w-xl text-muted-foreground">
          Nhung thước phim chan thuc ve cuoc song, van hoa va con nguoi vung cao
          Viet Nam.
        </p>
      </div>

      {typedVideos.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {typedVideos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      ) : (
        <p className="py-20 text-center text-muted-foreground">
          Chua co video nao duoc dang.
        </p>
      )}
    </div>
  )
}
