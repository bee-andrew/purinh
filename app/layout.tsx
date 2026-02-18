import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _inter = Inter({ subsets: ["latin", "vietnamese"] })
const _playfair = Playfair_Display({ subsets: ["latin", "vietnamese"] })

export const metadata: Metadata = {
  title: {
    default: "Pu Rinh - Van hoa Vung cao",
    template: "%s | Pu Rinh",
  },
  description:
    "Pu Rinh - Nen tang truyen thong van hoa vung cao Viet Nam. Kham pha cau chuyen, hinh anh va video ve cuoc song, con nguoi noi day.",
  keywords: ["van hoa vung cao", "truyen thong", "Viet Nam", "highland culture", "Pu Rinh"],
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: "Pu Rinh",
  },
}

export const viewport: Viewport = {
  themeColor: "#6b3a2a",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="vi">
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
