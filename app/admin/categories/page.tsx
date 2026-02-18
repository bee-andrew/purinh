import { createClient } from "@/lib/supabase/server"
import type { Category } from "@/lib/types"
import { DeleteButton } from "@/components/admin/delete-button"
import { CategoryForm } from "@/components/admin/category-form"

export default async function AdminCategoriesPage() {
  const supabase = await createClient()

  const { data: categories } = await supabase
    .from("categories")
    .select("*")
    .order("name")

  const typedCategories = (categories || []) as Category[]

  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-foreground">
        Danh muc
      </h1>
      <p className="mt-1 text-muted-foreground">
        Quan ly cac danh muc noi dung tren Pu Rinh.
      </p>

      {/* Create form */}
      <div className="mt-8">
        <h2 className="text-lg font-semibold text-foreground">
          Them danh muc moi
        </h2>
        <div className="mt-4">
          <CategoryForm />
        </div>
      </div>

      {/* Existing categories */}
      <div className="mt-10 overflow-hidden rounded-lg border border-border">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                Ten
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                Slug
              </th>
              <th className="hidden px-4 py-3 text-left text-sm font-medium text-muted-foreground md:table-cell">
                Mo ta
              </th>
              <th className="px-4 py-3 text-right text-sm font-medium text-muted-foreground">
                Hanh dong
              </th>
            </tr>
          </thead>
          <tbody>
            {typedCategories.map((cat) => (
              <tr
                key={cat.id}
                className="border-b border-border last:border-0"
              >
                <td className="px-4 py-3 font-medium text-foreground">
                  {cat.name}
                </td>
                <td className="px-4 py-3">
                  <code className="rounded bg-muted px-1.5 py-0.5 text-xs text-muted-foreground">
                    {cat.slug}
                  </code>
                </td>
                <td className="hidden px-4 py-3 text-sm text-muted-foreground md:table-cell">
                  {cat.description || "—"}
                </td>
                <td className="px-4 py-3 text-right">
                  <DeleteButton
                    id={cat.id}
                    table="categories"
                    label="Xoa"
                  />
                </td>
              </tr>
            ))}
            {typedCategories.length === 0 && (
              <tr>
                <td
                  colSpan={4}
                  className="px-4 py-8 text-center text-muted-foreground"
                >
                  Chua co danh muc nao.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
