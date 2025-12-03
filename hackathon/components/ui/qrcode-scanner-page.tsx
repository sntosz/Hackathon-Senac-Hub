"use client"

import { useState, useRef, useEffect } from "react"
import { ArrowLeft, Camera, Volume2, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { getAttractionByQrCode, getAttractions } from "@/lib/storage"
import type { Attraction } from "@/lib/types"
import { categoryLabels } from "@/lib/types"

interface QrScannerPageProps {
  onBack: () => void
  speak: (text: string) => void
  voiceEnabled: boolean
}

const demoAttraction = {
  id: "demo",
  name: "Onça-Pintada",
  category: "animal" as const,
  description:
    "A onça-pintada é o maior felino das Américas. Tem uma pelagem amarela dourada com manchas pretas em forma de rosetas. Pode pesar até 150 quilos e medir 2 metros de comprimento.",
  habitat: "Florestas tropicais, cerrado e pantanal brasileiro. Vive perto de rios e áreas com água abundante.",
  curiosities:
    "A onça-pintada tem a mordida mais forte entre todos os felinos do mundo, podendo quebrar o casco de tartarugas.",
  establishmentId: "demo",
  qrCode: "DEMO",
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
}

export function QrScannerPage({ onBack, speak, voiceEnabled }: QrScannerPageProps) {
  const [isScanning, setIsScanning] = useState(false)
  const [scannedData, setScannedData] = useState<Attraction | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [manualCode, setManualCode] = useState("")
  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)

  useEffect(() => {
    speak("Scanner de QR Code. Toque no botão Iniciar Câmera para começar a escanear, ou digite o código manualmente.")

    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop())
      }
    }
  }, [])

  const startCamera = async () => {
    try {
      setError(null)
      speak("Iniciando câmera. Aponte para um QR Code.")

      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      })

      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }
      setIsScanning(true)

      // Simulação: após 3 segundos, "escaneia" o primeiro código cadastrado
      setTimeout(() => {
        const attractions = getAttractions()
        if (attractions.length > 0) {
          handleQrCodeDetected(attractions[0].qrCode)
        } else {
          handleQrCodeDetected("DEMO")
        }
      }, 3000)
    } catch {
      setError("Não foi possível acessar a câmera. Verifique as permissões.")
      speak("Erro ao acessar a câmera. Verifique as permissões do navegador.")
    }
  }

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop())
      streamRef.current = null
    }
    setIsScanning(false)
  }

  const handleQrCodeDetected = (code: string) => {
    stopCamera()

    // Search in registered attractions
    const attraction = getAttractionByQrCode(code)

    if (attraction) {
      setScannedData(attraction)
      speakAttraction(attraction)
    } else if (code === "DEMO") {
      setScannedData(demoAttraction)
      speakAttraction(demoAttraction)
    } else {
      setError("QR Code não reconhecido. Verifique se o código está cadastrado no sistema.")
      speak("QR Code não reconhecido. Este código não está cadastrado no sistema.")
    }
  }

  const speakAttraction = (data: Attraction) => {
    const fullDescription = `
      ${data.name}. Categoria: ${categoryLabels[data.category]}. 
      ${data.description} 
      ${data.habitat ? `Habitat: ${data.habitat}` : ""} 
      ${data.curiosities ? `Curiosidade: ${data.curiosities}` : ""}
    `
    speak(fullDescription)
  }

  const handleManualSearch = () => {
    if (manualCode.trim()) {
      handleQrCodeDetected(manualCode.trim().toUpperCase())
    }
  }

  const simulateDemo = () => {
    speak("Carregando demonstração")
    // Try to load first registered attraction, or fall back to demo
    const attractions = getAttractions()
    if (attractions.length > 0) {
      handleQrCodeDetected(attractions[0].qrCode)
    } else {
      handleQrCodeDetected("DEMO")
    }
  }

  const repeatDescription = () => {
    if (scannedData) {
      speakAttraction(scannedData)
    }
  }

  const scanAgain = () => {
    setScannedData(null)
    setError(null)
    setManualCode("")
    speak("Pronto para escanear novamente. Toque em Iniciar Câmera.")
  }

  return (
    <main
      id="main-content"
      className="min-h-screen bg-background p-6 flex flex-col"
      role="main"
      aria-label="Scanner de QR Code"
    >
      {/* Header */}
      <header className="flex items-center gap-4 mb-6">
        <button
          onClick={onBack}
          className="p-4 rounded-2xl bg-secondary hover:bg-secondary/80 transition-colors focus:ring-4 focus:ring-primary"
          aria-label="Voltar para a página inicial"
        >
          <ArrowLeft className="w-8 h-8 text-foreground" aria-hidden="true" />
        </button>
        <h1 className="text-2xl md:text-3xl font-bold text-foreground">Escanear QR Code</h1>
      </header>

      {/* Conteúdo principal */}
      <div className="flex-1 flex flex-col gap-6">
        {!scannedData ? (
          <>
            {/* Área do scanner */}
            <div
              className="relative bg-card border-4 border-dashed border-border rounded-2xl overflow-hidden aspect-square max-w-md mx-auto w-full"
              role="region"
              aria-label="Área de visualização da câmera"
            >
              {isScanning ? (
                <>
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    className="w-full h-full object-cover"
                    aria-label="Visualização da câmera"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-48 h-48 border-4 border-primary rounded-2xl animate-pulse" aria-hidden="true" />
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 bg-card/90 rounded-xl p-4">
                    <div className="flex items-center gap-3">
                      <Loader2 className="w-6 h-6 text-primary animate-spin" aria-hidden="true" />
                      <span className="text-lg text-foreground">Procurando QR Code...</span>
                    </div>
                  </div>
                </>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-4 p-8">
                  <Camera className="w-24 h-24 text-muted-foreground" aria-hidden="true" />
                  <p className="text-xl text-center text-muted-foreground">Toque em "Iniciar Câmera" para escanear</p>
                </div>
              )}
            </div>

            <div
              className="bg-card border-2 border-border rounded-2xl p-6"
              role="region"
              aria-label="Digite o código manualmente"
            >
              <label htmlFor="manual-code" className="block text-lg font-semibold text-foreground mb-3">
                Ou digite o código manualmente:
              </label>
              <div className="flex gap-3">
                <input
                  id="manual-code"
                  type="text"
                  value={manualCode}
                  onChange={(e) => setManualCode(e.target.value)}
                  placeholder="Ex: TURISMO_ABC123"
                  className="flex-1 h-16 text-xl px-4 rounded-xl bg-background border-2 border-border focus:border-primary focus:ring-2 focus:ring-primary text-foreground placeholder:text-muted-foreground"
                  aria-label="Campo para digitar código do QR Code"
                />
                <Button
                  onClick={handleManualSearch}
                  disabled={!manualCode.trim()}
                  className="h-16 px-6 text-xl rounded-xl"
                  aria-label="Buscar atração pelo código"
                >
                  Buscar
                </Button>
              </div>
            </div>

            {error && (
              <div
                className="bg-destructive/20 border-2 border-destructive rounded-2xl p-6"
                role="alert"
                aria-live="assertive"
              >
                <p className="text-xl text-foreground">{error}</p>
              </div>
            )}

            {/* Botões de ação */}
            <div className="flex flex-col gap-4">
              {!isScanning ? (
                <>
                  <Button
                    onClick={startCamera}
                    className="h-20 text-2xl font-bold rounded-2xl bg-primary text-primary-foreground hover:bg-primary/90"
                    aria-label="Iniciar câmera para escanear QR Code"
                  >
                    <Camera className="w-8 h-8 mr-4" aria-hidden="true" />
                    Iniciar Câmera
                  </Button>

                  <Button
                    onClick={simulateDemo}
                    variant="outline"
                    className="h-20 text-2xl font-bold rounded-2xl border-2 border-accent text-accent hover:bg-accent hover:text-accent-foreground bg-transparent"
                    aria-label="Ver demonstração do sistema"
                  >
                    Ver Demonstração
                  </Button>
                </>
              ) : (
                <Button
                  onClick={stopCamera}
                  variant="destructive"
                  className="h-20 text-2xl font-bold rounded-2xl"
                  aria-label="Parar câmera"
                >
                  Parar Câmera
                </Button>
              )}
            </div>
          </>
        ) : (
          /* Resultado do scan */
          <div className="flex flex-col gap-6">
            <div
              className="bg-card border-2 border-primary rounded-2xl p-6"
              role="region"
              aria-label={`Informações sobre ${scannedData.name}`}
            >
              <div className="flex items-center gap-4 mb-4">
                <span className="px-4 py-2 bg-primary/20 text-primary rounded-xl text-lg font-semibold">
                  {categoryLabels[scannedData.category]}
                </span>
              </div>

              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{scannedData.name}</h2>

              <p className="text-xl md:text-2xl text-foreground leading-relaxed mb-6">{scannedData.description}</p>

              {scannedData.habitat && (
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-primary mb-2">Habitat</h3>
                  <p className="text-lg text-foreground">{scannedData.habitat}</p>
                </div>
              )}

              {scannedData.curiosities && (
                <div className="bg-accent/20 rounded-xl p-4">
                  <h3 className="text-xl font-bold text-accent mb-2">Curiosidade</h3>
                  <p className="text-lg text-foreground">{scannedData.curiosities}</p>
                </div>
              )}
            </div>

            {/* Botões de ação */}
            <div className="flex flex-col gap-4">
              <Button
                onClick={repeatDescription}
                className="h-20 text-2xl font-bold rounded-2xl bg-primary text-primary-foreground hover:bg-primary/90"
                aria-label="Ouvir descrição novamente"
              >
                <Volume2 className="w-8 h-8 mr-4" aria-hidden="true" />
                Ouvir Novamente
              </Button>

              <Button
                onClick={scanAgain}
                variant="outline"
                className="h-20 text-2xl font-bold rounded-2xl border-2 border-foreground bg-transparent"
                aria-label="Escanear outro QR Code"
              >
                Escanear Outro
              </Button>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
