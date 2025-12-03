import { type NextRequest, NextResponse } from "next/server"

// API gratuita Open-Meteo para clima + Geocoding
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const city = searchParams.get("city")
  const date = searchParams.get("date") // formato: YYYY-MM-DD

  if (!city) {
    return NextResponse.json({ error: "Cidade é obrigatória" }, { status: 400 })
  }

  try {
    // 1. Geocoding: converter cidade em coordenadas
    const geoResponse = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=pt`,
    )
    const geoData = await geoResponse.json()

    if (!geoData.results || geoData.results.length === 0) {
      return NextResponse.json({ error: "Cidade não encontrada" }, { status: 404 })
    }

    const { latitude, longitude, name, country } = geoData.results[0]

    // 2. Buscar previsão do tempo (até 16 dias no futuro)
    const weatherResponse = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,weathercode,windspeed_10m_max&timezone=auto&forecast_days=16`,
    )
    const weatherData = await weatherResponse.json()

    // 3. Encontrar o dia específico ou usar hoje
    let dayIndex = 0
    if (date && weatherData.daily?.time) {
      const foundIndex = weatherData.daily.time.findIndex((d: string) => d === date)
      if (foundIndex !== -1) dayIndex = foundIndex
    }

    const daily = weatherData.daily
    const weatherCode = daily.weathercode[dayIndex]

    // Mapear código do tempo para condição
    const condition = mapWeatherCode(weatherCode)

    return NextResponse.json({
      city: name,
      country,
      latitude,
      longitude,
      date: daily.time[dayIndex],
      weather: {
        temperatureMax: daily.temperature_2m_max[dayIndex],
        temperatureMin: daily.temperature_2m_min[dayIndex],
        precipitationProbability: daily.precipitation_probability_max[dayIndex],
        windSpeed: daily.windspeed_10m_max[dayIndex],
        condition,
        weatherCode,
      },
    })
  } catch (error) {
    console.error("Erro ao buscar clima:", error)
    return NextResponse.json({ error: "Erro ao buscar dados do clima" }, { status: 500 })
  }
}

function mapWeatherCode(code: number): string {
  // WMO Weather interpretation codes
  if (code === 0) return "ensolarado"
  if (code <= 3) return "parcialmente nublado"
  if (code <= 49) return "nublado"
  if (code <= 69) return "chuvoso"
  if (code <= 79) return "neve"
  if (code <= 99) return "tempestade"
  return "desconhecido"
}
