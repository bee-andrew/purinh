import { createClient } from "@/lib/supabase/server"
import { notFound } from "next/navigation"
import { VideoForm } from "@/components/admin/video-form"
import type { Video, Category } from "@/lib/types"

interface Props {
  params: Promise<{ id: string }>
}

export default async function EditVideoPage({ params }: Props) {
  const { id } = await params
  const supabase = await createClient()

  const [videoRes, categoriesRes] = await Promise.all([
    supabase.from("videos").select("*").eq("id", id).single(),
    supabase.from("categories").select("*").order("name"),
  ])

  if (!videoRes.data) notFound()

  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-foreground">
        Chinh sua video
      </h1>
      <p className="mt-1 text-muted-foreground">
        Cap nhat thong tin video.
      </p>
      <div className="mt-8">
        <VideoForm
          video={videoRes.data as Video}
          categories={(categoriesRes.data || []) as Category[]}
        />
      </div>
    </div>
  )
}
