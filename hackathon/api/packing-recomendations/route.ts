interface WeatherData {
  temperatureMax: number
  temperatureMin: number
  condition: string
  precipitationProbability: number
  windSpeed: number
}

interface PackingItem {
  name: string
  reason: string
  priority: "essencial" | "recomendado" | "opcional"
  category: "roupa" | "acessorio" | "higiene" | "documento" | "eletronico" | "saude" | "outro"
}

// Base de conhecimento para recomendações
const CULTURAL_TIPS: Record<string, string[]> = {
  "united arab emirates": [
    "Vista roupas modestas em locais públicos, cobrindo ombros e joelhos",
    "Sexta-feira é dia sagrado, muitos locais abrem mais tarde",
    "Gorjetas de 10% são comuns em restaurantes",
  ],
  japan: [
    "Tire os sapatos antes de entrar em templos e casas",
    "Evite falar alto em transporte público",
    "Leve dinheiro em espécie, muitos locais não aceitam cartão",
  ],
  brazil: [
    "Protetor solar é essencial mesmo em dias nublados",
    "Evite exibir objetos de valor em locais turísticos",
    "Experimente a culinária local em restaurantes por quilo",
  ],
  france: [
    "Cumprimente sempre com Bonjour ao entrar em estabelecimentos",
    "Museus costumam fechar às terças-feiras",
    "Gorjeta já está inclusa na conta, mas arredondar é educado",
  ],
  italy: [
    "Vista-se adequadamente para visitar igrejas",
    "O almoço é a refeição principal, jantar começa após 20h",
    "Cappuccino só se toma pela manhã na cultura italiana",
  ],
  default: [
    "Pesquise os costumes locais antes de viajar",
    "Tenha sempre uma cópia dos documentos importantes",
    "Informe seu banco sobre a viagem para evitar bloqueio do cartão",
  ],
}

function getWeatherConditionPt(condition: string): string {
  const conditions: Record<string, string> = {
    clear: "céu limpo",
    "partly cloudy": "parcialmente nublado",
    cloudy: "nublado",
    overcast: "encoberto",
    rain: "chuva",
    "light rain": "chuva leve",
    "heavy rain": "chuva forte",
    thunderstorm: "tempestade",
    snow: "neve",
    fog: "neblina",
  }
  return conditions[condition.toLowerCase()] || condition
}

function generateRecommendations(city: string, country: string, date: string, weather: WeatherData) {
  const items: PackingItem[] = []
  const { temperatureMax, temperatureMin, precipitationProbability, windSpeed } = weather
  const avgTemp = (temperatureMax + temperatureMin) / 2

  // Documentos essenciais (sempre)
  items.push({
    name: "Passaporte e cópias",
    reason: "Documento essencial para viagens internacionais",
    priority: "essencial",
    category: "documento",
  })
  items.push({
    name: "Seguro viagem",
    reason: "Proteção em caso de emergências médicas",
    priority: "essencial",
    category: "documento",
  })

  // Eletrônicos essenciais
  items.push({
    name: "Carregador portátil",
    reason: "Manter celular carregado para apps de acessibilidade",
    priority: "essencial",
    category: "eletronico",
  })
  items.push({
    name: "Adaptador de tomada universal",
    reason: "Tomadas podem ser diferentes no destino",
    priority: "essencial",
    category: "eletronico",
  })

  // Acessibilidade
  items.push({
    name: "Fones de ouvido",
    reason: "Para ouvir descrições de áudio e navegação",
    priority: "essencial",
    category: "eletronico",
  })

  // Baseado na temperatura
  if (avgTemp >= 30) {
    // Muito quente
    items.push({
      name: "Roupas leves e claras",
      reason: `Temperaturas altas de até ${temperatureMax}°C`,
      priority: "essencial",
      category: "roupa",
    })
    items.push({
      name: "Protetor solar FPS 50+",
      reason: "Proteção contra queimaduras solares",
      priority: "essencial",
      category: "saude",
    })
    items.push({
      name: "Chapéu ou boné",
      reason: "Proteção para cabeça contra sol forte",
      priority: "essencial",
      category: "acessorio",
    })
    items.push({
      name: "Garrafa de água reutilizável",
      reason: "Hidratação constante em clima quente",
      priority: "essencial",
      category: "outro",
    })
    items.push({
      name: "Óculos de sol",
      reason: "Proteção para os olhos em dias ensolarados",
      priority: "recomendado",
      category: "acessorio",
    })
  } else if (avgTemp >= 20) {
    // Agradável
    items.push({
      name: "Roupas leves e uma blusa de manga longa",
      reason: `Clima agradável entre ${temperatureMin}°C e ${temperatureMax}°C`,
      priority: "essencial",
      category: "roupa",
    })
    items.push({
      name: "Protetor solar FPS 30",
      reason: "Proteção básica contra sol",
      priority: "recomendado",
      category: "saude",
    })
  } else if (avgTemp >= 10) {
    // Frio moderado
    items.push({
      name: "Casaco médio ou jaqueta",
      reason: `Temperaturas amenas de ${temperatureMin}°C a ${temperatureMax}°C`,
      priority: "essencial",
      category: "roupa",
    })
    items.push({
      name: "Calças compridas",
      reason: "Proteção contra o frio",
      priority: "essencial",
      category: "roupa",
    })
    items.push({
      name: "Cachecol leve",
      reason: "Proteção extra para pescoço",
      priority: "recomendado",
      category: "acessorio",
    })
  } else {
    // Muito frio
    items.push({
      name: "Casaco grosso de inverno",
      reason: `Frio intenso com mínima de ${temperatureMin}°C`,
      priority: "essencial",
      category: "roupa",
    })
    items.push({
      name: "Luvas térmicas",
      reason: "Proteção para as mãos contra o frio",
      priority: "essencial",
      category: "acessorio",
    })
    items.push({
      name: "Gorro ou touca",
      reason: "Manter a cabeça aquecida",
      priority: "essencial",
      category: "acessorio",
    })
    items.push({
      name: "Cachecol grosso",
      reason: "Proteção essencial para pescoço",
      priority: "essencial",
      category: "acessorio",
    })
    items.push({
      name: "Botas impermeáveis",
      reason: "Proteção contra frio e umidade",
      priority: "essencial",
      category: "roupa",
    })
    items.push({
      name: "Meias térmicas",
      reason: "Manter os pés aquecidos",
      priority: "recomendado",
      category: "roupa",
    })
  }

  // Baseado na chuva
  if (precipitationProbability > 50) {
    items.push({
      name: "Guarda-chuva compacto",
      reason: `${precipitationProbability}% de chance de chuva`,
      priority: "essencial",
      category: "acessorio",
    })
    items.push({
      name: "Capa de chuva leve",
      reason: "Proteção extra contra chuva",
      priority: "recomendado",
      category: "roupa",
    })
  } else if (precipitationProbability > 20) {
    items.push({
      name: "Guarda-chuva compacto",
      reason: `${precipitationProbability}% de chance de chuva`,
      priority: "recomendado",
      category: "acessorio",
    })
  }

  // Baseado no vento
  if (windSpeed > 30) {
    items.push({
      name: "Corta-vento",
      reason: `Ventos fortes de ${windSpeed} km/h previstos`,
      priority: "essencial",
      category: "roupa",
    })
  } else if (windSpeed > 15) {
    items.push({
      name: "Jaqueta leve",
      reason: `Ventos moderados de ${windSpeed} km/h`,
      priority: "recomendado",
      category: "roupa",
    })
  }

  // Itens de saúde
  items.push({
    name: "Kit de primeiros socorros",
    reason: "Medicamentos básicos e curativos",
    priority: "recomendado",
    category: "saude",
  })
  items.push({
    name: "Medicamentos de uso contínuo",
    reason: "Nunca esqueça seus remédios pessoais",
    priority: "essencial",
    category: "saude",
  })

  // Dicas culturais
  const countryLower = country.toLowerCase()
  const tips = CULTURAL_TIPS[countryLower] || CULTURAL_TIPS["default"]

  // Resumo do clima
  const conditionPt = getWeatherConditionPt(weather.condition)
  const summary = `O clima em ${city} estará ${conditionPt} com temperaturas entre ${temperatureMin}°C e ${temperatureMax}°C. ${
    precipitationProbability > 50
      ? "Prepare-se para chuva."
      : precipitationProbability > 20
        ? "Pode chover, leve proteção."
        : "Tempo seco previsto."
  }`

  return { items, tips, summary }
}

export async function POST(request: Request) {
  try {
    const { city, country, date, weather } = await request.json()

    const recommendations = generateRecommendations(city, country, date, weather)

    return Response.json(recommendations)
  } catch (error) {
    console.error("Erro ao gerar recomendações:", error)
    return Response.json({ error: "Erro ao gerar recomendações" }, { status: 500 })
  }
}
