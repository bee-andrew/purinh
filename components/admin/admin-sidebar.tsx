"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  FileText,
  Video,
  FolderOpen,
  LogOut,
  Home,
} from "lucide-react"
import { signout } from "@/app/auth/actions"

const navItems = [
  { name: "Tong quan", href: "/admin", icon: LayoutDashboard },
  { name: "Bai viet", href: "/admin/articles", icon: FileText },
  { name: "Videos", href: "/admin/videos", icon: Video },
  { name: "Danh muc", href: "/admin/categories", icon: FolderOpen },
]

interface AdminSidebarProps {
  user: { email: string; name: string }
}

export function AdminSidebar({ user }: AdminSidebarProps) {
  const pathname = usePathname()

  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground">
      {/* Brand */}
      <div className="flex items-center gap-2 border-b border-sidebar-border px-4 py-4">
        <span className="font-serif text-xl font-bold text-sidebar-primary">
          Pu Rinh
        </span>
        <span className="rounded bg-sidebar-accent px-2 py-0.5 text-xs text-sidebar-accent-foreground">
          Admin
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-1 px-3 py-4" aria-label="Admin navigation">
        {navItems.map((item) => {
          const isActive =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.name}
            </Link>
          )
        })}
      </nav>

      {/* Bottom section */}
      <div className="border-t border-sidebar-border px-3 py-4">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
        >
          <Home className="h-4 w-4" />
          Trang chu
        </Link>
        <form action={signout}>
          <button
            type="submit"
            className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
          >
            <LogOut className="h-4 w-4" />
            Dang xuat
          </button>
        </form>
        <div className="mt-3 px-3">
          <p className="truncate text-xs text-sidebar-foreground/50">
            {user.name}
          </p>
          <p className="truncate text-xs text-sidebar-foreground/40">
            {user.email}
          </p>
        </div>
      </div>
    </aside>
  )
}
