import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function AuthErrorPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-sm space-y-6 text-center">
        <h1 className="font-serif text-3xl font-bold text-foreground">
          Da xay ra loi
        </h1>
        <p className="text-muted-foreground">
          Khong the xac thuc. Vui long thu lai.
        </p>
        <Button asChild>
          <Link href="/auth/login">Thu dang nhap lai</Link>
        </Button>
      </div>
    </div>
  )
}
