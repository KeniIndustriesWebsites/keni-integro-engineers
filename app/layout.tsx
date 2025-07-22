import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Toaster } from "@/components/ui/toaster"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Integro Engineers & Constructions - Construction Equipment Rental",
  description:
    "Machinery Rental services. Excavators, cranes, bulldozers, and more. Reliable machinery for your construction projects.",
  keywords: "construction equipment rental, excavator rental, crane rental, bulldozer rental, construction machinery",
  authors: [{ name: "Integro Engineers & Constructions" }],
  openGraph: {
    title: "Integro Engineers & Constructions - Construction Equipment Rental",
    description: "Machinery Rental services with modern machinery and expert support.",
    type: "website",
  },
  viewport: "width=device-width, initial-scale=1, viewport-fit=cover",
  generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen w-full overflow-x-hidden`}>
        <Header />
        <main className="w-full">
          {children}
        </main>
        <Footer />
        <Toaster />
      </body>
    </html>
  )
}
