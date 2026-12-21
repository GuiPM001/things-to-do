import { ArrowDownUp, ChevronDown, Search, X } from "lucide-react";
import { Chip } from "@/components/Chip";
import { categoryStyles } from "@/components/category-style";
import { type Filters, type FacetCounts, type SortKey, type MinRating, sortLabels } from "@/lib/filters";
import {
  CATEGORY_ORDER,
  type PlaceCategory,
  categoryLabels,
  midiaGenreLabels,
  midiaTypeLabels,
  subTypeLabelsByCategory,
  subTypeTitles,
} from "@/types/place";

interface FilterBarProps {
  filters: Filters;
  counts: FacetCounts;
  onChange: (patch: Partial<Filters>) => void;
  onCategoryChange: (category: PlaceCategory | "all") => void;
}

const selectClass =
  "h-11 w-full appearance-none rounded-xl border bg-card pl-9 pr-9 text-sm font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

const rowClass = "scrollbar-none -mx-4 flex items-center gap-2 overflow-x-auto px-4 py-0.5 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0";

/** Opções de um grupo de chips: só as que existem na lista atual (mais a selecionada). */
function visibleOptions(labels: Record<string, string>, counts: Record<string, number>, selected: string) {
  return Object.entries(labels).filter(([key]) => (counts[key] ?? 0) > 0 || key === selected);
}

export function FilterBar({ filters, counts, onChange, onCategoryChange }: FilterBarProps) {
  const isVisited = filters.status === "visited";
  const { category } = filters;

  const sortKeys: SortKey[] = isVisited ? ["recent", "oldest", "rating", "name"] : ["recent", "oldest", "name"];
  const subLabels = category !== "all" ? subTypeLabelsByCategory[category] : undefined;
  const subOptions = subLabels ? visibleOptions(subLabels, counts.subType, filters.subType) : [];
  const typeOptions = category === "midia" ? visibleOptions(midiaTypeLabels, counts.midiaType, filters.midiaType) : [];
  const genreOptions = category === "midia" ? visibleOptions(midiaGenreLabels, counts.genre, filters.genre) : [];

  const activeClass = category !== "all" ? categoryStyles[category].active : undefined;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2.5">
        <label className="relative block min-w-[220px] flex-[1_1_280px]">
          <span className="sr-only">Buscar por nome, local ou anotação</span>
          <Search className="pointer-events-none absolute left-3.5 top-3 h-[18px] w-[18px] text-muted-foreground" aria-hidden />
          <input
            type="search"
            value={filters.query}
            onChange={(e) => onChange({ query: e.target.value })}
            placeholder="Buscar por nome, local ou anotação"
            autoComplete="off"
            enterKeyHint="search"
            className="h-11 w-full rounded-xl border bg-card pl-10 pr-10 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-search-cancel-button]:hidden"
          />
          {filters.query && (
            <button
              type="button"
              aria-label="Limpar busca"
              onClick={() => onChange({ query: "" })}
              className="absolute right-1.5 top-1.5 flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground hover:bg-muted"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </label>

        <label className="relative block w-[calc(50%-5px)] min-w-[160px] flex-none sm:w-48">
          <span className="sr-only">Ordenar por</span>
          <ArrowDownUp className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" aria-hidden />
          <select
            value={filters.sort}
            onChange={(e) => onChange({ sort: e.target.value as SortKey })}
            className={selectClass}
          >
            {sortKeys.map((key) => (
              <option key={key} value={key}>
                {sortLabels[key]}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-3.5 h-4 w-4 text-muted-foreground" aria-hidden />
        </label>

        {isVisited && (
          <label className="relative block w-[calc(50%-5px)] min-w-[160px] flex-none sm:w-44">
            <span className="sr-only">Filtrar por nota</span>
            <select
              value={filters.minRating}
              onChange={(e) => onChange({ minRating: Number(e.target.value) as MinRating })}
              className={selectClass.replace("pl-9", "pl-3.5")}
            >
              <option value={0}>Todas as notas</option>
              <option value={4}>4 estrelas ou mais</option>
              <option value={5}>Somente 5 estrelas</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-3.5 h-4 w-4 text-muted-foreground" aria-hidden />
          </label>
        )}
      </div>

      <div role="group" aria-label="Categoria" className={rowClass}>
        <Chip label="Todos" count={counts.total} active={category === "all"} onClick={() => onCategoryChange("all")} />
        {CATEGORY_ORDER.map((cat) => (
          <Chip
            key={cat}
            label={categoryLabels[cat]}
            count={counts.category[cat] ?? 0}
            active={category === cat}
            onClick={() => onCategoryChange(cat)}
            activeClassName={categoryStyles[cat].active}
            dotClassName={categoryStyles[cat].dot}
          />
        ))}
      </div>

      {subOptions.length > 1 || (subOptions.length === 1 && filters.subType !== "all") ? (
        <div role="group" aria-label={subTypeTitles[category as PlaceCategory]} className={rowClass}>
          <span className="shrink-0 pr-1 text-[13px] font-semibold text-muted-foreground">{subTypeTitles[category as PlaceCategory]}</span>
          <Chip size="sm" label="Todos" active={filters.subType === "all"} onClick={() => onChange({ subType: "all" })} activeClassName={activeClass} />
          {subOptions.map(([key, label]) => (
            <Chip
              key={key}
              size="sm"
              label={label}
              count={counts.subType[key] ?? 0}
              active={filters.subType === key}
              onClick={() => onChange({ subType: filters.subType === key ? "all" : key })}
              activeClassName={activeClass}
            />
          ))}
        </div>
      ) : null}

      {typeOptions.length > 1 || (typeOptions.length === 1 && filters.midiaType !== "all") ? (
        <div role="group" aria-label="Formato" className={rowClass}>
          <span className="shrink-0 pr-1 text-[13px] font-semibold text-muted-foreground">Formato</span>
          <Chip size="sm" label="Todos" active={filters.midiaType === "all"} onClick={() => onChange({ midiaType: "all" })} activeClassName={activeClass} />
          {typeOptions.map(([key, label]) => (
            <Chip
              key={key}
              size="sm"
              label={label}
              count={counts.midiaType[key] ?? 0}
              active={filters.midiaType === key}
              onClick={() => onChange({ midiaType: filters.midiaType === key ? "all" : key })}
              activeClassName={activeClass}
            />
          ))}
        </div>
      ) : null}

      {genreOptions.length > 1 || (genreOptions.length === 1 && filters.genre !== "all") ? (
        <div role="group" aria-label="Gênero" className={rowClass}>
          <span className="shrink-0 pr-1 text-[13px] font-semibold text-muted-foreground">Gênero</span>
          <Chip size="sm" label="Todos" active={filters.genre === "all"} onClick={() => onChange({ genre: "all" })} activeClassName={activeClass} />
          {genreOptions.map(([key, label]) => (
            <Chip
              key={key}
              size="sm"
              label={label}
              count={counts.genre[key] ?? 0}
              active={filters.genre === key}
              onClick={() => onChange({ genre: filters.genre === key ? "all" : key })}
              activeClassName={activeClass}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
