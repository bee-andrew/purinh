import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div className="space-y-3">
            <h3 className="font-serif text-xl font-bold text-primary">
              Pu Rinh
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Nen tang truyen thong van hoa vung cao Viet Nam. Luu giu va chia se
              nhung cau chuyen, hinh anh dep ve cuoc song noi day.
            </p>
          </div>

          {/* Quick links */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-foreground">
              Lien ket nhanh
            </h4>
            <nav className="flex flex-col gap-2" aria-label="Footer navigation">
              <Link
                href="/tv"
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                Pu Rinh TV
              </Link>
              <Link
                href="/bai-viet"
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                Bai viet
              </Link>
              <Link
                href="/gioi-thieu"
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                Gioi thieu
              </Link>
              <Link
                href="/lien-he"
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                Lien he
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-foreground">Lien he</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>Email: contact@purinh.vn</p>
              <p>Vung cao Viet Nam</p>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-6 text-center">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Pu Rinh. Moi quyen duoc bao luu.
          </p>
        </div>
      </div>
    </footer>
  )
}
