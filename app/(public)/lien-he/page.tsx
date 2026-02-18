import type { Metadata } from "next"
import { ContactForm } from "@/components/contact-form"
import { Mail, MapPin } from "lucide-react"

export const metadata: Metadata = {
  title: "Lien he",
  description:
    "Lien he voi Pu Rinh de hop tac, dong gop noi dung hoac dat cau hoi.",
}

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 lg:px-8">
      <h1 className="font-serif text-4xl font-bold text-foreground">Lien he</h1>
      <p className="mt-2 text-muted-foreground">
        Ban co cau hoi hoac muon hop tac? Hay lien he voi chung toi.
      </p>

      <div className="mt-10 grid gap-10 md:grid-cols-2">
        {/* Contact info */}
        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <Mail className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Email</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                contact@purinh.vn
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <MapPin className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Dia chi</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Vung cao Viet Nam
              </p>
            </div>
          </div>
        </div>

        {/* Contact form */}
        <ContactForm />
      </div>
    </div>
  )
}
