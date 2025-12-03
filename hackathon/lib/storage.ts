import type { Attraction, Establishment } from "./types"

const ATTRACTIONS_KEY = "turismo_acessivel_attractions"
const ESTABLISHMENTS_KEY = "turismo_acessivel_establishments"

// Establishments
export function getEstablishments(): Establishment[] {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem(ESTABLISHMENTS_KEY)
  return data ? JSON.parse(data) : []
}

export function saveEstablishment(establishment: Omit<Establishment, "id" | "createdAt" | "updatedAt">): Establishment {
  const establishments = getEstablishments()
  const newEstablishment: Establishment = {
    ...establishment,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  establishments.push(newEstablishment)
  localStorage.setItem(ESTABLISHMENTS_KEY, JSON.stringify(establishments))
  return newEstablishment
}

export function updateEstablishment(id: string, data: Partial<Establishment>): Establishment | null {
  const establishments = getEstablishments()
  const index = establishments.findIndex((e) => e.id === id)
  if (index === -1) return null

  establishments[index] = {
    ...establishments[index],
    ...data,
    updatedAt: new Date().toISOString(),
  }
  localStorage.setItem(ESTABLISHMENTS_KEY, JSON.stringify(establishments))
  return establishments[index]
}

export function deleteEstablishment(id: string): boolean {
  const establishments = getEstablishments()
  const filtered = establishments.filter((e) => e.id !== id)
  if (filtered.length === establishments.length) return false

  localStorage.setItem(ESTABLISHMENTS_KEY, JSON.stringify(filtered))
  // Also delete related attractions
  const attractions = getAttractions().filter((a) => a.establishmentId !== id)
  localStorage.setItem(ATTRACTIONS_KEY, JSON.stringify(attractions))
  return true
}

// Attractions
export function getAttractions(): Attraction[] {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem(ATTRACTIONS_KEY)
  return data ? JSON.parse(data) : []
}

export function getAttractionByQrCode(qrCode: string): Attraction | null {
  const attractions = getAttractions()
  return attractions.find((a) => a.qrCode === qrCode) || null
}

export function saveAttraction(attraction: Omit<Attraction, "id" | "qrCode" | "createdAt" | "updatedAt">): Attraction {
  const attractions = getAttractions()
  const newAttraction: Attraction = {
    ...attraction,
    id: crypto.randomUUID(),
    qrCode: `TURISMO_${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  attractions.push(newAttraction)
  localStorage.setItem(ATTRACTIONS_KEY, JSON.stringify(attractions))
  return newAttraction
}

export function updateAttraction(id: string, data: Partial<Attraction>): Attraction | null {
  const attractions = getAttractions()
  const index = attractions.findIndex((a) => a.id === id)
  if (index === -1) return null

  attractions[index] = {
    ...attractions[index],
    ...data,
    updatedAt: new Date().toISOString(),
  }
  localStorage.setItem(ATTRACTIONS_KEY, JSON.stringify(attractions))
  return attractions[index]
}

export function deleteAttraction(id: string): boolean {
  const attractions = getAttractions()
  const filtered = attractions.filter((a) => a.id !== id)
  if (filtered.length === attractions.length) return false

  localStorage.setItem(ATTRACTIONS_KEY, JSON.stringify(filtered))
  return true
}
