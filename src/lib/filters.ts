import { type Place, type PlaceCategory, getSubTypeLabel, midiaGenreLabels, midiaTypeLabels } from "@/types/place";

export type Status = "wishlist" | "visited";
export type SortKey = "recent" | "oldest" | "name" | "rating";
export type MinRating = 0 | 4 | 5;

export interface Filters {
  status: Status;
  query: string;
  category: PlaceCategory | "all";
  /** Tipo de cozinha / experiência / viagem. */
  subType: string | "all";
  midiaType: string | "all";
  genre: string | "all";
  minRating: MinRating;
  sort: SortKey;
}

export const DEFAULT_FILTERS: Filters = {
  status: "wishlist",
  query: "",
  category: "all",
  subType: "all",
  midiaType: "all",
  genre: "all",
  minRating: 0,
  sort: "recent",
};

export const sortLabels: Record<SortKey, string> = {
  recent: "Mais recentes",
  oldest: "Mais antigos",
  name: "A a Z",
  rating: "Melhor avaliados",
};

/** Minúsculas e sem acentos, para busca tolerante ("cafe" encontra "Café"). */
export function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function searchableText(place: Place): string {
  return normalize(
    [
      place.name,
      place.location,
      place.notes,
      getSubTypeLabel(place),
      place.midiaType && midiaTypeLabels[place.midiaType],
      place.midiaGenre && midiaGenreLabels[place.midiaGenre],
    ]
      .filter(Boolean)
      .join(" "),
  );
}

/** Data usada para ordenar: criação na lista "Queremos", conclusão em "Realizamos". */
export function sortDate(place: Place): number {
  const iso = place.visited ? (place.completedAt ?? place.dateChange) : (place.createdAt ?? place.dateChange);
  return new Date(iso).getTime() || 0;
}

type Facet = "category" | "subType" | "midiaType" | "genre";

/**
 * Aplica os filtros. `skip` ignora um conjunto de facetas: é assim que se obtêm as
 * contagens de cada chip (o número de itens que apareceriam se o chip fosse escolhido).
 */
export function filterPlaces(places: Place[], filters: Filters, skip: Facet[] = []): Place[] {
  const query = normalize(filters.query);
  const skipSet = new Set(skip);
  return places.filter((place) => {
    if (place.visited !== (filters.status === "visited")) return false;
    if (query && !searchableText(place).includes(query)) return false;
    if (filters.status === "visited" && filters.minRating > 0 && (place.rating ?? 0) < filters.minRating) return false;
    if (!skipSet.has("category") && filters.category !== "all" && place.category !== filters.category) return false;
    if (!skipSet.has("subType") && filters.subType !== "all" && place.subType !== filters.subType) return false;
    if (!skipSet.has("midiaType") && filters.midiaType !== "all" && place.midiaType !== filters.midiaType) return false;
    if (!skipSet.has("genre") && filters.genre !== "all" && place.midiaGenre !== filters.genre) return false;
    return true;
  });
}

export function sortPlaces(places: Place[], sort: SortKey): Place[] {
  const copy = places.slice();
  switch (sort) {
    case "oldest":
      return copy.sort((a, b) => sortDate(a) - sortDate(b));
    case "name":
      return copy.sort((a, b) => a.name.localeCompare(b.name, "pt-BR", { sensitivity: "base" }));
    case "rating":
      return copy.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0) || sortDate(b) - sortDate(a));
    default:
      return copy.sort((a, b) => sortDate(b) - sortDate(a));
  }
}

export function countBy<T extends string>(places: Place[], pick: (place: Place) => T | undefined): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const place of places) {
    const key = pick(place);
    if (key) counts[key] = (counts[key] ?? 0) + 1;
  }
  return counts;
}

export interface FacetCounts {
  total: number;
  category: Record<string, number>;
  subType: Record<string, number>;
  midiaType: Record<string, number>;
  genre: Record<string, number>;
}

/** Contagens "facetadas": cada grupo de chips ignora o próprio filtro. */
export function computeFacetCounts(places: Place[], filters: Filters): FacetCounts {
  // Categorias: ignoram categoria e tudo que depende dela.
  const forCategory = filterPlaces(places, filters, ["category", "subType", "midiaType", "genre"]);
  const forSubType = filterPlaces(places, filters, ["subType"]);
  const forMidiaType = filterPlaces(places, filters, ["midiaType"]);
  const forGenre = filterPlaces(places, filters, ["genre"]);
  return {
    total: forCategory.length,
    category: countBy(forCategory, (p) => p.category),
    subType: countBy(forSubType, (p) => p.subType),
    midiaType: countBy(forMidiaType, (p) => p.midiaType),
    genre: countBy(forGenre, (p) => p.midiaGenre),
  };
}

export function hasActiveFilters(filters: Filters): boolean {
  return (
    filters.query.trim() !== "" ||
    filters.category !== "all" ||
    filters.subType !== "all" ||
    filters.midiaType !== "all" ||
    filters.genre !== "all" ||
    filters.minRating !== 0
  );
}

export function clearFilters(filters: Filters): Filters {
  return { ...DEFAULT_FILTERS, status: filters.status, sort: filters.sort };
}

export function pickRandom<T>(list: T[], exclude?: (item: T) => boolean): T | undefined {
  const pool = list.length > 1 && exclude ? list.filter((item) => !exclude(item)) : list;
  if (pool.length === 0) return undefined;
  return pool[Math.floor(Math.random() * pool.length)];
}
