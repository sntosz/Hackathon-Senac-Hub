export interface Attraction {
  id: string
  name: string
  description: string
  category: "animal" | "art" | "nature" | "history" | "other"
  habitat?: string
  curiosities?: string
  establishmentId: string
  qrCode: string
  createdAt: string
  updatedAt: string
}

export interface Establishment {
  id: string
  name: string
  address: string
  type: "museum" | "zoo" | "aquarium" | "park" | "monument" | "other"
  phone?: string
  createdAt: string
  updatedAt: string
}

export const categoryLabels: Record<Attraction["category"], string> = {
  animal: "Animal",
  art: "Arte",
  nature: "Natureza",
  history: "História",
  other: "Outro",
}

export const establishmentTypeLabels: Record<Establishment["type"], string> = {
  museum: "Museu",
  zoo: "Zoológico",
  aquarium: "Aquário",
  park: "Parque",
  monument: "Monumento",
  other: "Outro",
}
