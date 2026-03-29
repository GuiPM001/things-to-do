export type PlaceCategory = "restaurante" | "experiencia" | "midia" | "viagem";

export type RestauranteSubType = "cafeteria" | "italiana" | "hamburguer" | "pizzaria" | "bar" | "asiatica" | "brasileira" | "mexicana" | "bistro" | "doceria" | "outro";
export type ExperienciaSubType = "exposicao" | "museu" | "ar_livre" | "esporte" | "show" | "teatro" | "aula" | "outro";
export type MidiaType = "filme" | "serie" | "anime";
export type MidiaGenre = "terror" | "suspense" | "animacao" | "comedia" | "drama" | "acao" | "romance" | "ficcao" | "documentario" | "outro";
export type TravelType = "nacional" | "internacional";

export interface Place {
  id: string;
  name: string;
  category: PlaceCategory;
  embedUrl: string;
  location?: string;
  visited: boolean;
  rating?: number;
  dateChange: Date;
  subType?: string;
  midiaType?: MidiaType;
  midiaGenre?: MidiaGenre;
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

export const restauranteSubTypeLabels: Record<RestauranteSubType, string> = {
  cafeteria: "Cafeteria",
  italiana: "Comida Italiana",
  hamburguer: "Hambúrguer",
  pizzaria: "Pizzaria",
  bar: "Bar",
  asiatica: "Asiática",
  brasileira: "Brasileira",
  mexicana: "Mexicana",
  bistro: "Bistrô",
  doceria: "Doceria",
  outro: "Outro",
};

export const experienciaSubTypeLabels: Record<ExperienciaSubType, string> = {
  exposicao: "Exposição",
  museu: "Museu",
  ar_livre: "Ao Ar Livre",
  esporte: "Esporte",
  show: "Show",
  teatro: "Teatro",
  aula: "Aprendizado",
  outro: "Outro",
};

export const midiaTypeLabels: Record<MidiaType, string> = {
  filme: "Filme",
  serie: "Série",
  anime: "Anime"
};

export const travelTypeLabels: Record<TravelType, string> = {
  nacional: "Nacional",
  internacional: "Internacional"
};

export const midiaGenreLabels: Record<MidiaGenre, string> = {
  terror: "Terror",
  suspense: "Suspense",
  animacao: "Animação",
  comedia: "Comédia",
  drama: "Drama",
  acao: "Ação",
  romance: "Romance",
  ficcao: "Ficção Científica",
  documentario: "Documentário",
  outro: "Outro",
};
