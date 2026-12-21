export const CATEGORY_ORDER = ["restaurante", "experiencia", "midia", "viagem"] as const;
export type PlaceCategory = (typeof CATEGORY_ORDER)[number];

export type RestauranteSubType =
  | "cafeteria"
  | "italiana"
  | "hamburguer"
  | "pizzaria"
  | "bar"
  | "asiatica"
  | "brasileira"
  | "mexicana"
  | "bistro"
  | "doceria"
  | "outro";
export type ExperienciaSubType =
  | "exposicao"
  | "museu"
  | "ar_livre"
  | "esporte"
  | "show"
  | "teatro"
  | "aula"
  | "outro";
export type MidiaType = "filme" | "serie" | "anime";
export type MidiaGenre =
  | "terror"
  | "suspense"
  | "animacao"
  | "comedia"
  | "drama"
  | "acao"
  | "romance"
  | "ficcao"
  | "documentario"
  | "outro";
export type TravelType = "nacional" | "internacional";

/**
 * Item da lista, como trafega pela API (datas em ISO 8601).
 * Os nomes dos campos são os mesmos do formato antigo (Redis) para manter a
 * compatibilidade com os dados já existentes.
 */
export interface Place {
  id: string;
  name: string;
  category: PlaceCategory;
  /** Link de referência: Instagram, trailer no YouTube, site... */
  embedUrl?: string;
  location?: string;
  notes?: string;
  visited: boolean;
  rating?: number;
  subType?: string;
  midiaType?: MidiaType;
  midiaGenre?: MidiaGenre;
  createdAt?: string;
  completedAt?: string;
  /** Última alteração. */
  dateChange: string;
}

export const categoryLabels: Record<PlaceCategory, string> = {
  restaurante: "Gastronomia",
  experiencia: "Experiências",
  midia: "Filmes e séries",
  viagem: "Viagens",
};

export const restauranteSubTypeLabels: Record<RestauranteSubType, string> = {
  cafeteria: "Cafeteria",
  hamburguer: "Hambúrguer",
  pizzaria: "Pizzaria",
  bar: "Bar",
  brasileira: "Brasileira",
  italiana: "Italiana",
  asiatica: "Asiática",
  mexicana: "Mexicana",
  bistro: "Bistrô",
  doceria: "Doceria",
  outro: "Outro",
};

export const experienciaSubTypeLabels: Record<ExperienciaSubType, string> = {
  exposicao: "Exposição",
  museu: "Museu",
  ar_livre: "Ao ar livre",
  esporte: "Esporte",
  show: "Show",
  teatro: "Teatro",
  aula: "Aprendizado",
  outro: "Outro",
};

export const midiaTypeLabels: Record<MidiaType, string> = {
  filme: "Filme",
  serie: "Série",
  anime: "Anime",
};

export const travelTypeLabels: Record<TravelType, string> = {
  nacional: "Nacional",
  internacional: "Internacional",
};

export const midiaGenreLabels: Record<MidiaGenre, string> = {
  terror: "Terror",
  suspense: "Suspense",
  animacao: "Animação",
  comedia: "Comédia",
  drama: "Drama",
  acao: "Ação",
  romance: "Romance",
  ficcao: "Ficção científica",
  documentario: "Documentário",
  outro: "Outro",
};

/** Opções do campo `subType` para as categorias que o utilizam. */
export const subTypeLabelsByCategory: Partial<Record<PlaceCategory, Record<string, string>>> = {
  restaurante: restauranteSubTypeLabels,
  experiencia: experienciaSubTypeLabels,
  viagem: travelTypeLabels,
};

/** Nome do campo `subType` em cada categoria (usado em formulário e filtros). */
export const subTypeTitles: Partial<Record<PlaceCategory, string>> = {
  restaurante: "Tipo de cozinha",
  experiencia: "Tipo de experiência",
  viagem: "Tipo de viagem",
};

/** Rótulo legível do `subType` de um item, se houver. */
export function getSubTypeLabel(place: Pick<Place, "category" | "subType">): string | undefined {
  if (!place.subType) return undefined;
  return subTypeLabelsByCategory[place.category]?.[place.subType];
}
