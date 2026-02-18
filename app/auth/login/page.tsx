"use client"

import { login } from "@/app/auth/actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { useState, useTransition } from "react"

export default function LoginPage() {
  const searchParams = useSearchParams()
  const redirectTo = searchParams.get("redirect") || "/admin"
  const [error, setError] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()

  function handleSubmit(formData: FormData) {
    formData.set("redirect", redirectTo)
    startTransition(async () => {
      const result = await login(formData)
      if (result?.error) {
        setError(result.error)
      }
    })
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-sm space-y-6">
        <div className="text-center">
          <h1 className="font-serif text-3xl font-bold text-foreground">
            Pu Rinh
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Dang nhap vao he thong quan tri
          </p>
        </div>

        <form action={handleSubmit} className="space-y-4">
          {error && (
            <div className="rounded-md border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive">
              {error}
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="admin@purinh.vn"
              required
              autoComplete="email"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Mat khau</Label>
            <Input
              id="password"
              name="password"
              type="password"
              placeholder="Nhap mat khau"
              required
              autoComplete="current-password"
            />
          </div>

          <Button type="submit" className="w-full" disabled={isPending}>
            {isPending ? "Dang xu ly..." : "Dang nhap"}
          </Button>
        </form>

        <p className="text-center text-sm text-muted-foreground">
          Chua co tai khoan?{" "}
          <Link href="/auth/sign-up" className="text-primary underline">
            Dang ky
          </Link>
        </p>

        <Link
          href="/"
          className="block text-center text-sm text-muted-foreground hover:text-foreground"
        >
          Quay ve trang chu
        </Link>
      </div>
    </div>
  )
}
