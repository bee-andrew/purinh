import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function SignUpSuccessPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-sm space-y-6 text-center">
        <h1 className="font-serif text-3xl font-bold text-foreground">
          Dang ky thanh cong!
        </h1>
        <p className="text-muted-foreground">
          Vui long kiem tra email cua ban de xac nhan tai khoan truoc khi dang nhap.
        </p>
        <Button asChild>
          <Link href="/auth/login">Quay lai trang dang nhap</Link>
        </Button>
      </div>
    </div>
  )
}
