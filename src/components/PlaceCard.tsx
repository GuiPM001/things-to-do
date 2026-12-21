import { memo } from "react";
import { Check, ExternalLink, Instagram, MapPin, MoreHorizontal, Pencil, Play, Trash2, Undo2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { StarRating } from "@/components/StarRating";
import { categoryStyles } from "@/components/category-style";
import { describeLink, mapsUrl } from "@/lib/links";
import { cn } from "@/lib/utils";
import { type Place, categoryLabels, getSubTypeLabel, midiaGenreLabels, midiaTypeLabels } from "@/types/place";

export interface PlaceCardActions {
  onComplete: (place: Place) => void;
  onEdit: (place: Place) => void;
  onMoveToWishlist: (id: string) => void;
  onDelete: (id: string) => void;
  onRate: (id: string, rating: number) => void;
  onTrailer: (place: Place) => void;
}

interface PlaceCardProps extends PlaceCardActions {
  place: Place;
}

const monthFormat = new Intl.DateTimeFormat("pt-BR", { month: "short", year: "numeric" });

function Tag({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-semibold", className)}>{children}</span>
  );
}

const linkClass =
  "inline-flex h-8 items-center gap-1.5 rounded-full border border-border px-3 text-[13px] font-semibold text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export const PlaceCard = memo(function PlaceCard({
  place,
  onComplete,
  onEdit,
  onMoveToWishlist,
  onDelete,
  onRate,
  onTrailer,
}: PlaceCardProps) {
  const style = categoryStyles[place.category];
  const link = describeLink(place.embedUrl);
  const subLabel = getSubTypeLabel(place);
  const doneDate = place.completedAt ?? place.dateChange;

  return (
    <article
      // content-visibility pula o layout/pintura de cards fora da tela: listas longas rolam mais leve.
      className="flex gap-3.5 rounded-2xl border bg-card p-4 shadow-sm transition-shadow [contain-intrinsic-size:auto_150px] [content-visibility:auto] hover:shadow-md"
    >
      <div className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-xl", style.tint, style.text)}>
        <style.Icon className="h-[22px] w-[22px]" aria-hidden />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-[17px] font-bold leading-snug tracking-tight [overflow-wrap:anywhere]">{place.name}</h3>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label={`Mais opções para ${place.name}`}
                className="-mr-2 -mt-1.5 h-9 w-9 shrink-0 rounded-full text-muted-foreground"
              >
                <MoreHorizontal className="h-[18px] w-[18px]" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 rounded-xl">
              <DropdownMenuItem className="gap-2 py-2.5" onSelect={() => onEdit(place)}>
                <Pencil className="h-4 w-4" /> Editar
              </DropdownMenuItem>
              {place.visited && (
                <DropdownMenuItem className="gap-2 py-2.5" onSelect={() => onMoveToWishlist(place.id)}>
                  <Undo2 className="h-4 w-4" /> Voltar para “Queremos”
                </DropdownMenuItem>
              )}
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="gap-2 py-2.5 text-destructive focus:text-destructive"
                onSelect={() => onDelete(place.id)}
              >
                <Trash2 className="h-4 w-4" /> Excluir
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <Tag className={cn(style.tint, style.text)}>{categoryLabels[place.category]}</Tag>
          {subLabel && <Tag className="bg-muted text-foreground/80">{subLabel}</Tag>}
          {place.midiaType && <Tag className="bg-muted text-foreground/80">{midiaTypeLabels[place.midiaType]}</Tag>}
          {place.midiaGenre && <Tag className="bg-muted text-foreground/80">{midiaGenreLabels[place.midiaGenre]}</Tag>}
        </div>

        {place.location && (
          <a
            href={mapsUrl(place.location)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit max-w-full items-center gap-1.5 text-[13.5px] text-muted-foreground hover:text-foreground hover:underline"
          >
            <MapPin className="h-[15px] w-[15px] shrink-0" aria-hidden />
            <span className="truncate">{place.location}</span>
            <span className="sr-only">(abrir no mapa)</span>
          </a>
        )}

        {place.notes && (
          <p className="line-clamp-3 whitespace-pre-line text-[13.5px] leading-snug text-foreground/80">{place.notes}</p>
        )}

        <div className="mt-1 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex min-h-9 flex-wrap items-center gap-2">
            {link?.kind === "youtube" && (
              <button type="button" onClick={() => onTrailer(place)} className={linkClass}>
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden /> Trailer
              </button>
            )}
            {link && link.kind !== "youtube" && (
              <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                {link.kind === "instagram" ? (
                  <Instagram className="h-3.5 w-3.5" aria-hidden />
                ) : (
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                )}
                <span className="max-w-[160px] truncate">{link.label}</span>
              </a>
            )}
            {place.visited && (
              <StarRating
                value={place.rating ?? 0}
                size="sm"
                onChange={(rating) => onRate(place.id, rating)}
                className="-ml-1"
              />
            )}
          </div>

          {place.visited ? (
            <span className="text-[13px] font-medium text-muted-foreground" suppressHydrationWarning>
              Concluído em {monthFormat.format(new Date(doneDate))}
            </span>
          ) : (
            <Button
              size="sm"
              onClick={() => onComplete(place)}
              className="h-10 gap-1.5 rounded-full px-[18px] font-semibold"
            >
              <Check className="h-4 w-4" aria-hidden /> Concluir
            </Button>
          )}
        </div>
      </div>
    </article>
  );
});
