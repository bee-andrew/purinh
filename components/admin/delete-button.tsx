"use client"

import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { useTransition } from "react"

interface DeleteButtonProps {
  id: string
  table: "articles" | "videos" | "categories"
  label?: string
}

export function DeleteButton({ id, table, label = "Xoa" }: DeleteButtonProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  function handleDelete() {
    if (!confirm("Ban co chac muon xoa?")) return

    startTransition(async () => {
      const supabase = createClient()
      await supabase.from(table).delete().eq("id", id)
      router.refresh()
    })
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={handleDelete}
      disabled={isPending}
      className="text-destructive hover:text-destructive"
    >
      {isPending ? "..." : label}
    </Button>
  )
}
