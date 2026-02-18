"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { useState, useTransition } from "react"
import type { Video, Category } from "@/lib/types"

interface VideoFormProps {
  video?: Video | null
  categories: Category[]
}

function generateSlug(title: string) {
  return title
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim()
}

export function VideoForm({ video, categories }: VideoFormProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)
  const [title, setTitle] = useState(video?.title || "")
  const [slug, setSlug] = useState(video?.slug || "")

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)

    const titleVal = formData.get("title") as string
    const data = {
      title: titleVal,
      slug: formData.get("slug") as string || generateSlug(titleVal),
      description: (formData.get("description") as string) || null,
      youtube_id: formData.get("youtube_id") as string,
      thumbnail_url: (formData.get("thumbnail_url") as string) || null,
      category_id: (formData.get("category_id") as string) || null,
      status: formData.get("status") as "draft" | "published",
      published_at:
        formData.get("status") === "published"
          ? video?.published_at || new Date().toISOString()
          : null,
    }

    startTransition(async () => {
      const supabase = createClient()
      setError(null)

      if (video) {
        const { error: err } = await supabase
          .from("videos")
          .update(data)
          .eq("id", video.id)
        if (err) {
          setError(err.message)
          return
        }
      } else {
        const { error: err } = await supabase.from("videos").insert(data)
        if (err) {
          setError(err.message)
          return
        }
      }

      router.push("/admin/videos")
      router.refresh()
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="rounded-md border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive">
          {error}
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="title">Tieu de</Label>
          <Input
            id="title"
            name="title"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value)
              if (!video) setSlug(generateSlug(e.target.value))
            }}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="slug">Slug (URL)</Label>
          <Input
            id="slug"
            name="slug"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="youtube_id">YouTube Video ID</Label>
        <Input
          id="youtube_id"
          name="youtube_id"
          defaultValue={video?.youtube_id || ""}
          placeholder="dQw4w9WgXcQ"
          required
        />
        <p className="text-xs text-muted-foreground">
          {"ID cua video YouTube (phan sau \"v=\" trong URL)"}
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Mo ta</Label>
        <Textarea
          id="description"
          name="description"
          defaultValue={video?.description || ""}
          rows={4}
        />
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="space-y-2">
          <Label htmlFor="thumbnail_url">URL thumbnail (tuy chon)</Label>
          <Input
            id="thumbnail_url"
            name="thumbnail_url"
            type="url"
            defaultValue={video?.thumbnail_url || ""}
            placeholder="De trong de dung YouTube thumbnail"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="category_id">Danh muc</Label>
          <Select
            name="category_id"
            defaultValue={video?.category_id || "none"}
          >
            <SelectTrigger>
              <SelectValue placeholder="Chon danh muc" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">Khong co</SelectItem>
              {categories.map((cat) => (
                <SelectItem key={cat.id} value={cat.id}>
                  {cat.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="status">Trang thai</Label>
          <Select name="status" defaultValue={video?.status || "draft"}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="draft">Nhap</SelectItem>
              <SelectItem value="published">Dang</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Button type="submit" disabled={isPending}>
          {isPending ? "Dang luu..." : video ? "Cap nhat" : "Them video"}
        </Button>
        <Button
          type="button"
          variant="ghost"
          onClick={() => router.push("/admin/videos")}
        >
          Huy
        </Button>
      </div>
    </form>
  )
}
