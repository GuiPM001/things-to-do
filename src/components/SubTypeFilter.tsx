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
}: SubTypeFilterProps) {
  const showRestaurante = category === "all" || category === "restaurante";
  const showExperiencia = category === "all" || category === "experiencia";
  const showMidia = category === "all" || category === "midia";

  const hasFilters = showRestaurante || showExperiencia || showMidia;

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
      {hasFilters && (
        <div className="flex flex-wrap gap-1.5">
          {(showRestaurante && category === "restaurante") && (
            <>
              <FilterChip label="Todos" active={selectedSubType === "all"} onClick={() => onSubTypeChange("all")} />
              {Object.entries(restauranteSubTypeLabels).map(([k, v]) => (
                <FilterChip key={k} label={v} active={selectedSubType === k} onClick={() => onSubTypeChange(k)} />
              ))}
            </>
          )}

          {(showExperiencia && category === "experiencia") && (
            <>
              <FilterChip label="Todos" active={selectedSubType === "all"} onClick={() => onSubTypeChange("all")} />
              {Object.entries(experienciaSubTypeLabels).map(([k, v]) => (
                <FilterChip key={k} label={v} active={selectedSubType === k} onClick={() => onSubTypeChange(k)} />
              ))}
            </>
          )}

          {(showMidia && category === "midia") && (
            <div className="flex flex-col gap-2 w-full">
              <div className="flex flex-wrap gap-1.5">
                <FilterChip label="Todos" active={selectedMidiaType === "all"} onClick={() => onMidiaTypeChange("all")} />
                {Object.entries(midiaTypeLabels).map(([k, v]) => (
                  <FilterChip key={k} label={v} active={selectedMidiaType === k} onClick={() => onMidiaTypeChange(k)} />
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5">
                <FilterChip label="Todos gêneros" active={selectedGenre === "all"} onClick={() => onGenreChange("all")} />
                {Object.entries(midiaGenreLabels).map(([k, v]) => (
                  <FilterChip key={k} label={v} active={selectedGenre === k} onClick={() => onGenreChange(k)} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function FilterChip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all border",
        active
          ? "bg-primary text-primary-foreground border-primary shadow-sm"
          : "bg-muted/50 text-muted-foreground border-border hover:bg-muted"
      )}
    >
      {label}
    </button>
  );
}
