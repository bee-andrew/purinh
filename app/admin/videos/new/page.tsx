import { createClient } from "@/lib/supabase/server"
import { VideoForm } from "@/components/admin/video-form"
import type { Category } from "@/lib/types"

export default async function NewVideoPage() {
  const supabase = await createClient()
  const { data: categories } = await supabase
    .from("categories")
    .select("*")
    .order("name")

  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-foreground">
        Them video moi
      </h1>
      <p className="mt-1 text-muted-foreground">
        Dien thong tin ben duoi de them video moi vao Pu Rinh TV.
      </p>
      <div className="mt-8">
        <VideoForm categories={(categories || []) as Category[]} />
      </div>
    </div>
  )
}
