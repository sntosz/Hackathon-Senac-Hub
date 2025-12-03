"use client"

import { useState, useEffect } from "react"
import {
  ArrowLeft,
  MapPin,
  Calendar,
  Search,
  Volume2,
  Sun,
  Cloud,
  CloudRain,
  Snowflake,
  Wind,
  CloudSun,
  Zap,
  Loader2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface PackingRecommendationsProps {
  onBack: () => void
  speak: (text: string) => void
  voiceEnabled: boolean
}

interface WeatherResponse {
  city: string
  country: string
  date: string
  weather: {
    temperatureMax: number
    temperatureMin: number
    precipitationProbability: number
    windSpeed: number
    condition: string
    weatherCode: number
  }
}

interface PackingItem {
  name: string
  reason: string
  priority: "essencial" | "recomendado" | "opcional"
  category: string
}

interface AIRecommendations {
  items: PackingItem[]
  tips: string[]
  summary: string
}

const WeatherIcon = ({ condition }: { condition: string }) => {
  const iconClass = "w-16 h-16"
  if (condition.includes("ensolarado")) return <Sun className={`${iconClass} text-accent`} aria-hidden="true" />
  if (condition.includes("parcialmente")) return <CloudSun className={`${iconClass} text-accent`} aria-hidden="true" />
  if (condition.includes("nublado"))
    return <Cloud className={`${iconClass} text-muted-foreground`} aria-hidden="true" />
  if (condition.includes("chuvoso")) return <CloudRain className={`${iconClass} text-chart-3`} aria-hidden="true" />
  if (condition.includes("neve")) return <Snowflake className={`${iconClass} text-chart-3`} aria-hidden="true" />
  if (condition.includes("tempestade")) return <Zap className={`${iconClass} text-destructive`} aria-hidden="true" />
  return <Wind className={`${iconClass} text-muted-foreground`} aria-hidden="true" />
}

export function PackingRecommendations({ onBack, speak }: PackingRecommendationsProps) {
  const [destination, setDestination] = useState("")
  const [travelDate, setTravelDate] = useState("")
  const [weatherData, setWeatherData] = useState<WeatherResponse | null>(null)
  const [recommendations, setRecommendations] = useState<AIRecommendations | null>(null)
  const [isSearching, setIsSearching] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    speak(
      "Recomendações de mala com inteligência artificial. Digite o nome da cidade e a data da viagem para receber sugestões personalizadas.",
    )
    // Define data padrão como amanhã
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    setTravelDate(tomorrow.toISOString().split("T")[0])
  }, [])

  const searchWeatherAndRecommendations = async () => {
    if (!destination.trim()) {
      setError("Por favor, digite o nome de uma cidade")
      speak("Por favor, digite o nome de uma cidade")
      return
    }

    setIsSearching(true)
    setError(null)
    setRecommendations(null)
    speak(`Buscando clima para ${destination}`)

    try {
      // 1. Buscar clima real
      const weatherRes = await fetch(`/api/weather?city=${encodeURIComponent(destination)}&date=${travelDate}`)

      if (!weatherRes.ok) {
        const errorData = await weatherRes.json()
        throw new Error(errorData.error || "Erro ao buscar clima")
      }

      const weather: WeatherResponse = await weatherRes.json()
      setWeatherData(weather)

      speak(
        `Clima encontrado para ${weather.city}, ${weather.country}. Temperatura máxima de ${weather.weather.temperatureMax} graus. Gerando recomendações com inteligência artificial.`,
      )

      setIsSearching(false)
      setIsGenerating(true)

      // 2. Gerar recomendações com IA
      const aiRes = await fetch("/api/packing-recommendations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(weather),
      })

      if (!aiRes.ok) throw new Error("Erro ao gerar recomendações")

      const aiData: AIRecommendations = await aiRes.json()
      setRecommendations(aiData)

      // Anunciar resultado
      const essenciais = aiData.items.filter((i) => i.priority === "essencial")
      speak(
        `${aiData.summary}. Encontrei ${essenciais.length} itens essenciais. ${essenciais
          .slice(0, 3)
          .map((i) => i.name)
          .join(". ")}. Toque em ouvir tudo para a lista completa.`,
      )
    } catch (err) {
      const message = err instanceof Error ? err.message : "Erro desconhecido"
      setError(message)
      speak(`Erro: ${message}. Tente novamente com outra cidade.`)
    } finally {
      setIsSearching(false)
      setIsGenerating(false)
    }
  }

  const readAllItems = () => {
    if (!recommendations) return

    const essenciais = recommendations.items.filter((i) => i.priority === "essencial")
    const recomendados = recommendations.items.filter((i) => i.priority === "recomendado")

    const text = `
      ${recommendations.summary}.
      Itens essenciais: ${essenciais.map((i) => `${i.name}, ${i.reason}`).join(". ")}.
      Itens recomendados: ${recomendados.map((i) => `${i.name}, ${i.reason}`).join(". ")}.
      Dicas para sua viagem: ${recommendations.tips.join(". ")}.
    `
    speak(text)
  }

  const resetSearch = () => {
    setDestination("")
    setWeatherData(null)
    setRecommendations(null)
    setError(null)
    speak("Pronto para nova busca. Digite o nome da cidade e a data.")
  }

  const formatDate = (dateStr: string) => {
    return new Date(dateStr + "T12:00:00").toLocaleDateString("pt-BR", {
      weekday: "long",
      day: "numeric",
      month: "long",
    })
  }

  return (
    <main
      id="main-content"
      className="min-h-screen bg-background p-6 flex flex-col"
      role="main"
      aria-label="Recomendações de mala de viagem com inteligência artificial"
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
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">Minha Mala</h1>
          <p className="text-lg text-primary">Powered by AI</p>
        </div>
      </header>

      {/* Formulário de busca */}
      <div className="mb-6 space-y-4">
        <div>
          <label htmlFor="destination-input" className="block text-xl font-semibold text-foreground mb-3">
            <MapPin className="w-6 h-6 inline mr-2" aria-hidden="true" />
            Para qual cidade você vai viajar?
          </label>
          <Input
            id="destination-input"
            type="text"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="Ex: Abu Dhabi, Paris, Tokyo..."
            className="h-16 text-xl px-6 rounded-2xl bg-input border-2 border-border focus:border-primary"
            aria-describedby="destination-help"
            onKeyDown={(e) => e.key === "Enter" && searchWeatherAndRecommendations()}
          />
          <p id="destination-help" className="text-lg text-muted-foreground mt-2">
            Funciona com qualquer cidade do mundo
          </p>
        </div>

        <div>
          <label htmlFor="date-input" className="block text-xl font-semibold text-foreground mb-3">
            <Calendar className="w-6 h-6 inline mr-2" aria-hidden="true" />
            Quando você vai viajar?
          </label>
          <Input
            id="date-input"
            type="date"
            value={travelDate}
            onChange={(e) => setTravelDate(e.target.value)}
            className="h-16 text-xl px-6 rounded-2xl bg-input border-2 border-border focus:border-primary"
            min={new Date().toISOString().split("T")[0]}
          />
        </div>

        <Button
          onClick={searchWeatherAndRecommendations}
          disabled={isSearching || isGenerating}
          className="w-full h-20 text-2xl font-bold rounded-2xl bg-primary text-primary-foreground hover:bg-primary/90"
          aria-label="Buscar clima e gerar recomendações"
        >
          {isSearching ? (
            <>
              <Loader2 className="w-8 h-8 mr-3 animate-spin" aria-hidden="true" />
              Buscando clima...
            </>
          ) : isGenerating ? (
            <>
              <Loader2 className="w-8 h-8 mr-3 animate-spin" aria-hidden="true" />
              IA gerando recomendações...
            </>
          ) : (
            <>
              <Search className="w-8 h-8 mr-3" aria-hidden="true" />
              Buscar e Recomendar
            </>
          )}
        </Button>
      </div>

      {error && (
        <div
          className="bg-destructive/20 border-2 border-destructive rounded-2xl p-6 mb-6"
          role="alert"
          aria-live="assertive"
        >
          <p className="text-xl text-foreground">{error}</p>
        </div>
      )}

      {/* Resultado do clima */}
      {weatherData && (
        <div className="flex-1 flex flex-col gap-6">
          <div
            className="bg-card border-2 border-primary rounded-2xl p-6"
            role="region"
            aria-label={`Clima em ${weatherData.city}`}
          >
            <div className="flex items-center gap-6">
              <WeatherIcon condition={weatherData.weather.condition} />
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-foreground">
                  {weatherData.city}, {weatherData.country}
                </h2>
                <p className="text-lg text-muted-foreground capitalize">{formatDate(weatherData.date)}</p>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-4xl font-bold text-primary">
                    {Math.round(weatherData.weather.temperatureMax)}°
                  </span>
                  <span className="text-2xl text-muted-foreground">
                    / {Math.round(weatherData.weather.temperatureMin)}°C
                  </span>
                </div>
                <p className="text-xl text-muted-foreground capitalize mt-1">
                  {weatherData.weather.condition} • Chuva: {weatherData.weather.precipitationProbability}%
                </p>
              </div>
            </div>
          </div>

          {/* Recomendações da IA */}
          {recommendations && (
            <>
              {/* Resumo */}
              <div
                className="bg-primary/10 border-2 border-primary rounded-2xl p-6"
                role="region"
                aria-label="Resumo do clima"
              >
                <p className="text-xl text-foreground">{recommendations.summary}</p>
              </div>

              {/* Lista de itens */}
              <div role="region" aria-label="Lista de itens recomendados pela IA">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold text-foreground">O que levar na mala</h2>
                  <Button
                    onClick={readAllItems}
                    variant="outline"
                    className="h-14 px-6 text-lg rounded-xl border-2 border-primary text-primary bg-transparent"
                    aria-label="Ouvir todos os itens"
                  >
                    <Volume2 className="w-5 h-5 mr-2" aria-hidden="true" />
                    Ouvir Tudo
                  </Button>
                </div>

                {/* Itens essenciais */}
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-destructive mb-3 flex items-center gap-2">
                    <span className="w-4 h-4 bg-destructive rounded-full" aria-hidden="true" />
                    Essenciais
                  </h3>
                  <ul className="space-y-3" role="list">
                    {recommendations.items
                      .filter((item) => item.priority === "essencial")
                      .map((item, index) => (
                        <li key={index} className="bg-card border-2 border-border rounded-xl p-4">
                          <p className="text-xl font-semibold text-foreground">{item.name}</p>
                          <p className="text-lg text-muted-foreground">{item.reason}</p>
                        </li>
                      ))}
                  </ul>
                </div>

                {/* Itens recomendados */}
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-accent mb-3 flex items-center gap-2">
                    <span className="w-4 h-4 bg-accent rounded-full" aria-hidden="true" />
                    Recomendados
                  </h3>
                  <ul className="space-y-3" role="list">
                    {recommendations.items
                      .filter((item) => item.priority === "recomendado")
                      .map((item, index) => (
                        <li key={index} className="bg-card border-2 border-border rounded-xl p-4">
                          <p className="text-xl font-semibold text-foreground">{item.name}</p>
                          <p className="text-lg text-muted-foreground">{item.reason}</p>
                        </li>
                      ))}
                  </ul>
                </div>

                {/* Dicas */}
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-chart-3 mb-3">Dicas para sua viagem</h3>
                  <ul className="space-y-3" role="list">
                    {recommendations.tips.map((tip, index) => (
                      <li key={index} className="bg-card border-2 border-chart-3/50 rounded-xl p-4">
                        <p className="text-lg text-foreground">{tip}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <Button
                onClick={resetSearch}
                variant="outline"
                className="h-16 text-xl font-bold rounded-2xl border-2 border-foreground bg-transparent mb-6"
                aria-label="Buscar outra cidade"
              >
                <MapPin className="w-6 h-6 mr-3" aria-hidden="true" />
                Buscar Outra Cidade
              </Button>
            </>
          )}
        </div>
      )}
    </main>
  )
}
