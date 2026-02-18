import { createClient } from "@/lib/supabase/server"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus } from "lucide-react"
import type { Article } from "@/lib/types"
import { DeleteButton } from "@/components/admin/delete-button"

export default async function AdminArticlesPage() {
  const supabase = await createClient()

  const { data: articles } = await supabase
    .from("articles")
    .select("*, category:categories(name)")
    .order("created_at", { ascending: false })

  const typedArticles = (articles || []) as Article[]

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl font-bold text-foreground">
            Bai viet
          </h1>
          <p className="mt-1 text-muted-foreground">
            Quan ly tat ca bai viet tren Pu Rinh
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/articles/new">
            <Plus className="mr-2 h-4 w-4" /> Tao bai viet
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
                Danh muc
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
            {typedArticles.map((article) => (
              <tr
                key={article.id}
                className="border-b border-border last:border-0"
              >
                <td className="px-4 py-3">
                  <p className="font-medium text-foreground">{article.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(article.created_at).toLocaleDateString("vi-VN")}
                  </p>
                </td>
                <td className="hidden px-4 py-3 md:table-cell">
                  <span className="text-sm text-muted-foreground">
                    {article.category?.name || "—"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <Badge
                    variant={
                      article.status === "published" ? "default" : "secondary"
                    }
                  >
                    {article.status === "published" ? "Da dang" : "Nhap"}
                  </Badge>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button variant="ghost" size="sm" asChild>
                      <Link href={`/admin/articles/${article.id}`}>Sua</Link>
                    </Button>
                    <DeleteButton
                      id={article.id}
                      table="articles"
                      label="Xoa"
                    />
                  </div>
                </td>
              </tr>
            ))}
            {typedArticles.length === 0 && (
              <tr>
                <td
                  colSpan={4}
                  className="px-4 py-8 text-center text-muted-foreground"
                >
                  Chua co bai viet nao.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
