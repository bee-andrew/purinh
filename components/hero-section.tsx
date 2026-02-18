import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden">
      <Image
        src="/images/hero-highland.jpg"
        alt="Phong canh vung cao Viet Nam"
        fill
        className="object-cover"
        priority
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-foreground/50" />
      <div className="relative z-10 mx-auto max-w-3xl px-4 text-center">
        <h1 className="text-balance font-serif text-4xl font-bold leading-tight text-background md:text-5xl lg:text-6xl">
          Cau chuyen tu nhung dinh nui
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-pretty text-lg leading-relaxed text-background/90">
          Kham pha van hoa, con nguoi va thien nhien vung cao Viet Nam qua nhung
          bai viet va video chan thuc nhat.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Link href="/bai-viet">Doc bai viet</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-background/50 bg-background/10 text-background hover:bg-background/20 hover:text-background"
          >
            <Link href="/tv">Xem Pu Rinh TV</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
