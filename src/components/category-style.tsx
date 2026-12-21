import { Clapperboard, Plane, Ticket, UtensilsCrossed, type LucideIcon } from "lucide-react";
import type { PlaceCategory } from "@/types/place";

interface CategoryStyle {
  Icon: LucideIcon;
  /** Texto e ícone na cor da categoria. */
  text: string;
  /** Fundo translúcido da categoria. */
  tint: string;
  /** Ponto colorido usado nos chips. */
  dot: string;
  /** Chip ativo: fundo sólido da categoria. */
  active: string;
  /** Seleção suave (formulário): borda, fundo e texto da categoria. */
  selected: string;
}

// As classes precisam aparecer por extenso para o Tailwind enxergá-las.
export const categoryStyles: Record<PlaceCategory, CategoryStyle> = {
  restaurante: {
    Icon: UtensilsCrossed,
    text: "text-cat-food",
    tint: "bg-cat-food/10",
    dot: "bg-cat-food",
    active: "border-cat-food bg-cat-food text-background",
    selected: "border-cat-food bg-cat-food/10 text-cat-food",
  },
  experiencia: {
    Icon: Ticket,
    text: "text-cat-exp",
    tint: "bg-cat-exp/10",
    dot: "bg-cat-exp",
    active: "border-cat-exp bg-cat-exp text-background",
    selected: "border-cat-exp bg-cat-exp/10 text-cat-exp",
  },
  midia: {
    Icon: Clapperboard,
    text: "text-cat-media",
    tint: "bg-cat-media/10",
    dot: "bg-cat-media",
    active: "border-cat-media bg-cat-media text-background",
    selected: "border-cat-media bg-cat-media/10 text-cat-media",
  },
  viagem: {
    Icon: Plane,
    text: "text-cat-trip",
    tint: "bg-cat-trip/10",
    dot: "bg-cat-trip",
    active: "border-cat-trip bg-cat-trip text-background",
    selected: "border-cat-trip bg-cat-trip/10 text-cat-trip",
  },
};
