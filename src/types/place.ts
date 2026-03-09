export type PlaceCategory = "restaurante" | "experiencia" | "ar-livre";

export interface Place {
  id: string;
  name: string;
  category: PlaceCategory;
  location: string;
  instagramUrl: string;
  visited: boolean;
  rating?: number; // 1-5
}

export const categoryLabels: Record<PlaceCategory, string> = {
  restaurante: "Restaurante",
  experiencia: "Experiência",
  "ar-livre": "Ar Livre",
};

export const categoryIcons: Record<PlaceCategory, string> = {
  restaurante: "🍽️",
  experiencia: "✨",
  "ar-livre": "🌿",
};
