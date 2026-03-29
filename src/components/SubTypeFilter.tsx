import { useMemo } from "react";
import { Button } from "@/components/ui/button";
import { ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Place, PlaceCategory } from "@/types/place";
import {
  restauranteSubTypeLabels,
  experienciaSubTypeLabels,
  midiaTypeLabels,
  midiaGenreLabels,
  travelTypeLabels,
} from "@/types/place";

export type SortOrder = "newest" | "oldest";

interface SubTypeFilterProps {
  category: PlaceCategory | "all";
  selectedSubType: string | "all";
  onSubTypeChange: (v: string | "all") => void;
  selectedMidiaType: string | "all";
  onMidiaTypeChange: (v: string | "all") => void;
  selectedGenre: string | "all";
  onGenreChange: (v: string | "all") => void;
  sortOrder: SortOrder;
  onSortChange: (v: SortOrder) => void;
  items: Place[];
}

export function SubTypeFilter({
  category,
  selectedSubType,
  onSubTypeChange,
  selectedMidiaType,
  onMidiaTypeChange,
  selectedGenre,
  onGenreChange,
  sortOrder,
  onSortChange,
  items,
}: SubTypeFilterProps) {
  const counts = useMemo(() => {
    const catItems = category === "all" ? items : items.filter((p) => p.category === category);
    const subType: Record<string, number> = {};
    const midiaType: Record<string, number> = {};
    const genre: Record<string, number> = {};
    for (const p of catItems) {
      if (p.subType) subType[p.subType] = (subType[p.subType] || 0) + 1;
      if (p.midiaType) midiaType[p.midiaType] = (midiaType[p.midiaType] || 0) + 1;
      if (p.midiaGenre) genre[p.midiaGenre] = (genre[p.midiaGenre] || 0) + 1;
    }
    return { subType, midiaType, genre, total: catItems.length };
  }, [items, category]);

  return (
    <div className="space-y-3">
      {/* Sort */}
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onSortChange(sortOrder === "newest" ? "oldest" : "newest")}
          className="rounded-full text-xs font-bold gap-1.5"
        >
          {sortOrder === "newest" ? (
            <><ArrowDown className="h-3 w-3" /> Mais recentes</>
          ) : (
            <><ArrowUp className="h-3 w-3" /> Mais antigos</>
          )}
        </Button>
      </div>

      {/* Subcategory filters */}
        <div className="flex flex-wrap gap-1.5">
          {category === "restaurante" && (
            <>
              <FilterChip label="Todos" count={counts.total} active={selectedSubType === "all"} onClick={() => onSubTypeChange("all")} />
              {Object.entries(restauranteSubTypeLabels).map(([k, v]) => (
                <FilterChip key={k} label={v} count={counts.subType[k] || 0} active={selectedSubType === k} onClick={() => onSubTypeChange(k)} />
              ))}
            </>
          )}

          {category === "experiencia" && (
            <>
              <FilterChip label="Todos" count={counts.total} active={selectedSubType === "all"} onClick={() => onSubTypeChange("all")} />
              {Object.entries(experienciaSubTypeLabels).map(([k, v]) => (
                <FilterChip key={k} label={v} count={counts.subType[k] || 0} active={selectedSubType === k} onClick={() => onSubTypeChange(k)} />
              ))}
            </>
          )}
          
          {category === "viagem" && (
            <>
              <FilterChip label="Todos" count={counts.total} active={selectedSubType === "all"} onClick={() => onSubTypeChange("all")} />
              {Object.entries(travelTypeLabels).map(([k, v]) => (
                <FilterChip key={k} label={v} count={counts.subType[k] || 0} active={selectedSubType === k} onClick={() => onSubTypeChange(k)} />
              ))}
            </>
          )}

          {category === "midia" && (
            <div className="flex flex-col gap-2 w-full">
              <div className="flex flex-wrap gap-1.5">
                <FilterChip label="Todos" count={counts.total} active={selectedMidiaType === "all"} onClick={() => onMidiaTypeChange("all")} />
                {Object.entries(midiaTypeLabels).map(([k, v]) => (
                  <FilterChip key={k} label={v} count={counts.midiaType[k] || 0} active={selectedMidiaType === k} onClick={() => onMidiaTypeChange(k)} />
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5">
                <FilterChip label="Todos gêneros" count={counts.total} active={selectedGenre === "all"} onClick={() => onGenreChange("all")} />
                {Object.entries(midiaGenreLabels).map(([k, v]) => (
                  <FilterChip key={k} label={v} count={counts.genre[k] || 0} active={selectedGenre === k} onClick={() => onGenreChange(k)} />
                ))}
              </div>
            </div>
          )}
        </div>
    </div>
  );
}

function FilterChip({ label, count, active, onClick }: { label: string; count?: number; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all border inline-flex items-center gap-1",
        active
          ? "bg-primary text-primary-foreground border-primary shadow-sm"
          : "bg-muted/50 text-muted-foreground border-border hover:bg-muted"
      )}
    >
      {label}
      {count !== undefined && (
        <span className={cn(
          "text-[10px] font-bold min-w-[16px] h-4 rounded-full inline-flex items-center justify-center"
        )}>
          ({count})
        </span>
      )}
    </button>
  );
}
