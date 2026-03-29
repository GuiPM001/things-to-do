import { Button } from "@/components/ui/button";
import { type PlaceCategory, categoryLabels, categoryIcons } from "@/types/place";
import { cn } from "@/lib/utils";

interface CategoryFilterProps {
  selected: PlaceCategory | "all";
  onChange: (category: PlaceCategory | "all") => void;
}

const categories: (PlaceCategory | "all")[] = ["all", "restaurante", "experiencia", "midia", "viagem"];

export function CategoryFilter({ selected, onChange }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((cat) => (
        <Button
          key={cat}
          variant={selected === cat ? "default" : "outline"}
          size="sm"
          onClick={() => onChange(cat)}
          className={cn(
            "rounded-full text-xs font-bold transition-all",
            selected === cat && "shadow-md shadow-primary/25"
          )}
        >
          {cat === "all" ? "🌟 Todos" : `${categoryIcons[cat]} ${categoryLabels[cat]}`}
        </Button>
      ))}
    </div>
  );
}
