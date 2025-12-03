import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Toaster } from "sonner"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "TurismoAcessível - Explore o mundo com todos os sentidos",
  description:
    "Aplicativo de turismo acessível para pessoas com baixa visão ou cegas. Escaneie QR Codes para ouvir descrições de atrações e receba recomendações de mala baseadas no clima.",
  generator: "v0.app",
}

export const viewport: Viewport = {
  themeColor: "#1a1a1a",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className="font-sans antialiased min-h-screen">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-primary focus:text-primary-foreground focus:px-6 focus:py-4 focus:text-xl focus:rounded-lg"
        >
          Pular para o conteúdo principal
        </a>
        {children}
        <Toaster position="top-center" richColors closeButton />
      </body>
    </html>
  )
}
