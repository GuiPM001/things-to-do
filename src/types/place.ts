export type PlaceCategory = "restaurante" | "experiencia" | "midia" | "viagem";

export interface Place {
  id: string;
  name: string;
  category: PlaceCategory;
  instagramUrl: string;
  visited: boolean;
  rating?: number; // 1-5
  dateChange: Date;
}

export const categoryLabels: Record<PlaceCategory, string> = {
  restaurante: "Restaurantes e Cafeterias",
  experiencia: "Experiências",
  midia: "Filmes / Séries",
  viagem: "Viagens",
};

export const categoryIcons: Record<PlaceCategory, string> = {
  restaurante: "☕",
  experiencia: "✨",
  midia: "🎬",
  viagem: "✈️",
};
