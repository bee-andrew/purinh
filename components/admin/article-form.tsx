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
import type { Article, Category } from "@/lib/types"

interface ArticleFormProps {
  article?: Article | null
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

export function ArticleForm({ article, categories }: ArticleFormProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)

    const title = formData.get("title") as string
    const data = {
      title,
      slug: formData.get("slug") as string || generateSlug(title),
      excerpt: (formData.get("excerpt") as string) || null,
      content: formData.get("content") as string,
      cover_image: (formData.get("cover_image") as string) || null,
      category_id: (formData.get("category_id") as string) || null,
      status: formData.get("status") as "draft" | "published",
      published_at:
        formData.get("status") === "published"
          ? article?.published_at || new Date().toISOString()
          : null,
    }

    startTransition(async () => {
      const supabase = createClient()
      setError(null)

      if (article) {
        const { error: err } = await supabase
          .from("articles")
          .update(data)
          .eq("id", article.id)
        if (err) {
          setError(err.message)
          return
        }
      } else {
        const { error: err } = await supabase.from("articles").insert(data)
        if (err) {
          setError(err.message)
          return
        }
      }

      router.push("/admin/articles")
      router.refresh()
    })
  }

  const [title, setTitle] = useState(article?.title || "")
  const [slug, setSlug] = useState(article?.slug || "")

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
              if (!article) setSlug(generateSlug(e.target.value))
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
        <Label htmlFor="excerpt">Mo ta ngan</Label>
        <Textarea
          id="excerpt"
          name="excerpt"
          defaultValue={article?.excerpt || ""}
          rows={2}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="content">Noi dung (HTML)</Label>
        <Textarea
          id="content"
          name="content"
          defaultValue={article?.content || ""}
          rows={12}
          required
        />
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="space-y-2">
          <Label htmlFor="cover_image">URL anh bia</Label>
          <Input
            id="cover_image"
            name="cover_image"
            type="url"
            defaultValue={article?.cover_image || ""}
            placeholder="https://..."
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="category_id">Danh muc</Label>
          <Select
            name="category_id"
            defaultValue={article?.category_id || "none"}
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
          <Select name="status" defaultValue={article?.status || "draft"}>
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
          {isPending ? "Dang luu..." : article ? "Cap nhat" : "Tao bai viet"}
        </Button>
        <Button
          type="button"
          variant="ghost"
          onClick={() => router.push("/admin/articles")}
        >
          Huy
        </Button>
      </div>
    </form>
  )
}
