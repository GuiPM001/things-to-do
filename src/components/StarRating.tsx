import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  value: number;
  /** Sem `onChange` a avaliação é só exibida. */
  onChange?: (value: number) => void;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizes = { sm: "h-[18px] w-[18px]", md: "h-6 w-6", lg: "h-9 w-9" };

export function StarRating({ value, onChange, size = "md", className }: StarRatingProps) {
  const stars = [1, 2, 3, 4, 5].map((n) => (
    <Star
      key={n}
      aria-hidden
      className={cn(sizes[size], n <= value ? "fill-star text-star" : "fill-transparent text-muted-foreground/50")}
    />
  ));

  if (!onChange) {
    return (
      <div role="img" aria-label={`${value} de 5 estrelas`} className={cn("flex gap-0.5", className)}>
        {stars}
      </div>
    );
  }

  return (
    <div role="radiogroup" aria-label="Nota" className={cn("flex gap-0.5", className)}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          role="radio"
          aria-checked={n === value}
          aria-label={`${n} ${n === 1 ? "estrela" : "estrelas"}`}
          onClick={() => onChange(n)}
          className={cn(
            "flex items-center justify-center rounded-lg transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            size === "lg" ? "h-12 w-12" : "h-9 w-9",
          )}
        >
          <Star
            aria-hidden
            className={cn(sizes[size], n <= value ? "fill-star text-star" : "fill-transparent text-muted-foreground/50")}
          />
        </button>
      ))}
    </div>
  );
}
