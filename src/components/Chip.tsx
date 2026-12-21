import { memo } from "react";
import { cn } from "@/lib/utils";

interface ChipProps {
  label: string;
  count?: number;
  active: boolean;
  onClick: () => void;
  /** Classes do estado ativo (por padrão, tom escuro neutro). */
  activeClassName?: string;
  dotClassName?: string;
  size?: "md" | "sm";
}

/** Botão em formato de pílula para filtros e seleção de tipo. */
export const Chip = memo(function Chip({
  label,
  count,
  active,
  onClick,
  activeClassName = "border-foreground bg-foreground text-background",
  dotClassName,
  size = "md",
}: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "inline-flex shrink-0 items-center gap-2 rounded-full border font-semibold transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        size === "md" ? "h-10 px-4 text-sm" : "h-9 px-3.5 text-[13px]",
        active ? activeClassName : "border-border bg-card text-foreground/85 hover:border-foreground/40",
      )}
    >
      {dotClassName && <span aria-hidden className={cn("h-2 w-2 rounded-full", active ? "bg-background" : dotClassName)} />}
      {label}
      {count !== undefined && <span className="font-medium opacity-80">{count}</span>}
    </button>
  );
});
