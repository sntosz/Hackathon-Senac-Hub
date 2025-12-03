"use client"

import { useState, useEffect } from "react"
import { QrCode, Backpack, Volume2, VolumeX, Home, Settings } from "lucide-react"
import { QrScannerPage } from "@/components/ui/qrcode-scanner-page"
import { PackingRecommendations } from "@/components/ui/packing-recommendations"
import { AccessibleButton } from "@/components/ui/acessible-button"
import Link from "next/link"

type Page = "home" | "scanner" | "packing"

export default function HomePage() {
  const [currentPage, setCurrentPage] = useState<Page>("home")
  const [voiceEnabled, setVoiceEnabled] = useState(true)

  const speak = (text: string) => {
    if (voiceEnabled && typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = "pt-BR"
      utterance.rate = 0.9
      utterance.pitch = 1
      window.speechSynthesis.speak(utterance)
    }
  }

  useEffect(() => {
    if (currentPage === "home") {
      speak(
        "Bem-vindo ao Turismo Acessível. Use os botões para navegar. Escanear QR Code para ouvir descrições de atrações. Ou Minha Mala para recomendações de viagem.",
      )
    }
  }, [currentPage, voiceEnabled])

  const navigateTo = (page: Page, announcement: string) => {
    speak(announcement)
    setCurrentPage(page)
  }

  const toggleVoice = () => {
    const newState = !voiceEnabled
    setVoiceEnabled(newState)
    if (newState) {
      setTimeout(() => speak("Áudio ativado"), 100)
    } else {
      window.speechSynthesis?.cancel()
    }
  }

  if (currentPage === "scanner") {
    return (
      <QrScannerPage
        onBack={() => navigateTo("home", "Voltando para a página inicial")}
        speak={speak}
        voiceEnabled={voiceEnabled}
      />
    )
  }

  if (currentPage === "packing") {
    return (
      <PackingRecommendations
        onBack={() => navigateTo("home", "Voltando para a página inicial")}
        speak={speak}
        voiceEnabled={voiceEnabled}
      />
    )
  }

  return (
    <main
      id="main-content"
      className="min-h-screen bg-background p-6 flex flex-col"
      role="main"
      aria-label="Página inicial do Turismo Acessível"
    >
      {/* Header */}
      <header className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center" aria-hidden="true">
            <Home className="w-8 h-8 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">TurismoAcessível</h1>
            <p className="text-lg text-muted-foreground">Explore o mundo com todos os sentidos</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/admin"
            className="p-4 rounded-2xl bg-secondary hover:bg-secondary/80 transition-colors focus:ring-4 focus:ring-primary"
            aria-label="Painel administrativo"
          >
            <Settings className="w-8 h-8 text-muted-foreground" aria-hidden="true" />
          </Link>
          <button
            onClick={toggleVoice}
            className="p-4 rounded-2xl bg-secondary hover:bg-secondary/80 transition-colors focus:ring-4 focus:ring-primary cursor-pointer"
            aria-label={voiceEnabled ? "Desativar áudio" : "Ativar áudio"}
            aria-pressed={voiceEnabled}
          >
            {voiceEnabled ? (
              <Volume2 className="w-8 h-8 text-primary" aria-hidden="true" />
            ) : (
              <VolumeX className="w-8 h-8 text-muted-foreground" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {/* Instrução de uso */}
      <div className="bg-card border-2 border-border rounded-2xl p-6 mb-8" role="region" aria-label="Instruções de uso">
        <p className="text-xl md:text-2xl text-card-foreground leading-relaxed">
          Toque nos botões abaixo para navegar. O aplicativo vai falar as descrições para você.
        </p>
      </div>

      {/* Botões de navegação principais */}
      <nav className="flex-1 flex flex-col gap-6" role="navigation" aria-label="Menu principal">
        <AccessibleButton
          icon={<QrCode className="w-12 h-12" aria-hidden="true" />}
          title="Escanear QR Code"
          description="Aponte a câmera para um QR Code e ouça a descrição da atração"
          onClick={() => navigateTo("scanner", "Abrindo scanner de QR Code. Aponte a câmera para um QR Code.")}
          variant="primary"
        />

        <AccessibleButton
          icon={<Backpack className="w-12 h-12" aria-hidden="true" />}
          title="Minha Mala"
          description="Receba sugestões do que levar baseado no clima do seu destino"
          onClick={() => navigateTo("packing", "Abrindo recomendações de mala. Informe seu destino e datas.")}
          variant="accent"
        />
      </nav>

      {/* Footer */}
      <footer className="mt-8 pt-6 border-t-2 border-border" role="contentinfo">
        <p className="text-center text-lg text-muted-foreground">Desenvolvido para o Hackathon de Turismo Acessível</p>
      </footer>
    </main>
  )
}
