export type PlaceCategory = "restaurante" | "experiencia" | "midia" | "viagem";

export type RestauranteSubType = "cafeteria" | "italiana" | "hamburguer" | "pizzaria" | "bar" | "japonesa" | "brasileira" | "mexicana" | "outro";
export type ExperienciaSubType = "exposicao" | "museu" | "ar_livre" | "esporte" | "show" | "teatro" | "outro";
export type MidiaType = "filme" | "serie";
export type MidiaGenre = "terror" | "suspense" | "animacao" | "comedia" | "drama" | "acao" | "romance" | "ficcao" | "documentario" | "outro";

export interface Place {
  id: string;
  name: string;
  category: PlaceCategory;
  instagramUrl: string;
  visited: boolean;
  rating?: number;
  dateChange: Date;
  // Subcategory fields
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
  japonesa: "Japonesa",
  brasileira: "Brasileira",
  mexicana: "Mexicana",
  outro: "Outro",
};

export const experienciaSubTypeLabels: Record<ExperienciaSubType, string> = {
  exposicao: "Exposição",
  museu: "Museu",
  ar_livre: "Ao Ar Livre",
  esporte: "Esporte",
  show: "Show",
  teatro: "Teatro",
  outro: "Outro",
};

export const midiaTypeLabels: Record<MidiaType, string> = {
  filme: "Filme",
  serie: "Série",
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
