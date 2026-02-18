import type { Metadata } from "next"
import Image from "next/image"

export const metadata: Metadata = {
  title: "Gioi thieu",
  description:
    "Tim hieu ve Pu Rinh - nen tang truyen thong van hoa vung cao Viet Nam.",
}

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 lg:px-8">
      <h1 className="font-serif text-4xl font-bold text-foreground">
        Gioi thieu ve Pu Rinh
      </h1>

      <div className="relative mt-8 aspect-[21/9] overflow-hidden rounded-lg">
        <Image
          src="/images/hero-highland.jpg"
          alt="Phong canh vung cao Viet Nam"
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 896px"
        />
      </div>

      <div className="mt-8 space-y-6 leading-relaxed text-foreground/90">
        <p>
          <strong className="font-serif text-lg text-foreground">Pu Rinh</strong>{" "}
          la nen tang truyen thong duoc xay dung voi muc tieu luu giu va chia se
          nhung cau chuyen, hinh anh va video chan thuc nhat ve cuoc song, con
          nguoi va van hoa cac dan toc vung cao Viet Nam.
        </p>

        <p>
          Chung toi tin rang moi ngon nui, moi ban lang deu mang trong minh nhung
          cau chuyen dac biet. Tu nhung phien cho vung cao ruc ro sac mau, den
          nhung dieu mua truyen thong duoc luu truyen qua nhieu the he - tat ca
          deu xung dang duoc ke lai va chia se rong rai hon.
        </p>

        <h2 className="mt-8 font-serif text-2xl font-bold text-foreground">
          Su menh cua chung toi
        </h2>
        <p>
          Pu Rinh ra doi tu tinh yeu voi vung cao va mong muon gop phan vao viec
          bao ton, phat huy nhung gia tri van hoa truyen thong cua cac dan toc
          thieu so. Chung toi muon tro thanh cau noi giua vung cao va cong dong,
          giup moi nguoi hieu hon ve cuoc song noi day.
        </p>

        <h2 className="mt-8 font-serif text-2xl font-bold text-foreground">
          Nhung gi chung toi lam
        </h2>
        <ul className="list-inside list-disc space-y-2 text-muted-foreground">
          <li>
            <span className="text-foreground/90">
              San xuat video ve cuoc song, van hoa vung cao (Pu Rinh TV)
            </span>
          </li>
          <li>
            <span className="text-foreground/90">
              Viet bai va chia se cau chuyen tu nhung chuyen di thuc te
            </span>
          </li>
          <li>
            <span className="text-foreground/90">
              Xay dung cong dong yeu thich va quan tam den vung cao
            </span>
          </li>
          <li>
            <span className="text-foreground/90">
              Ho tro quang ba du lich va san pham dia phuong
            </span>
          </li>
        </ul>
      </div>
    </div>
  )
}
