import { MapPin, Trash2, ArrowRight, PartyPopper } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StarRating } from "@/components/StarRating";
import { MapEmbed } from "@/components/MapEmbed";
import { InstagramEmbed } from "@/components/InstagramEmbed";
import { YouTubeEmbed } from "@/components/YouTubeEmbed";
import { type Place, categoryLabels, categoryIcons, restauranteSubTypeLabels, experienciaSubTypeLabels, midiaTypeLabels, midiaGenreLabels, travelTypeLabels } from "@/types/place";

interface PlaceCardProps {
  place: Place;
  onDelete: (id: string) => void;
  onMarkVisited?: (id: string) => void;
  onUpdateRating?: (id: string, rating: number) => void;
}

const categoryColors: Record<string, string> = {
  restaurante: "bg-secondary text-secondary-foreground",
  experiencia: "bg-accent/15 text-accent",
  midia: "bg-primary/10 text-primary",
};

export function PlaceCard({ place, onDelete, onMarkVisited, onUpdateRating }: PlaceCardProps) {
  return (
    <Card className="group overflow-hidden rounded-2xl border-2 border-border/60 transition-all hover:shadow-lg hover:-translate-y-0.5 hover:border-primary/30">
      <CardContent className="p-5 space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1.5 min-w-0">
            <h3 className="text-lg font-extrabold leading-tight text-foreground truncate">
              {place.name}
            </h3>
            <div className="flex items-center gap-2 flex-wrap">
              <Badge className={`text-xs font-semibold rounded-full px-3 py-0.5 border-0 ${categoryColors[place.category] ?? "bg-secondary text-secondary-foreground"}`}>
                {categoryIcons[place.category]} {categoryLabels[place.category]}
              </Badge>
              {place.subType && (
                <Badge variant="outline" className="text-[10px] rounded-full px-2 py-0.5">
                  {place.category === "restaurante" && restauranteSubTypeLabels[place.subType as keyof typeof restauranteSubTypeLabels]}
                  {place.category === "experiencia" && experienciaSubTypeLabels[place.subType as keyof typeof experienciaSubTypeLabels]}
                  {place.category === "viagem" && travelTypeLabels[place.subType as keyof typeof travelTypeLabels]}
                </Badge>
              )}
              {place.category === "midia" && place.midiaType && (
                <>
                  <Badge variant="outline" className="text-[10px] rounded-full px-2 py-0.5">
                    {midiaTypeLabels[place.midiaType]}
                  </Badge>
                  <Badge variant="outline" className="text-[10px] rounded-full px-2 py-0.5">
                    {midiaGenreLabels[place.midiaGenre]}
                  </Badge>
                </>
              )}
              {place.visited && place.rating && (
                <StarRating value={place.rating} onChange={(r) => onUpdateRating?.(place.id, r)} size="sm" />
              )}
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-full text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity hover:text-destructive hover:bg-destructive/10"
            onClick={() => onDelete(place.id)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>

        {/* Location for experiences only */}
        {place.category === "experiencia" && place.location && (
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{place.location}</span>
          </div>
        )}

        {/* Map for visited experiences */}
        {place.visited && place.category === "experiencia" && place.location && (
          <MapEmbed location={place.location} />
        )}

        {/* Instagram Embed for restaurants */}
        {place.category === "restaurante" && place.embedUrl && (
          <InstagramEmbed url={place.embedUrl} />
        )}

        {/* YouTube Embed for movies */}
        {place.category === "midia" && place.embedUrl && (
          <YouTubeEmbed url={place.embedUrl} />
        )}

        {/* Actions */}
        <div className="flex items-center justify-end pt-1">
          {!place.visited && onMarkVisited && (
            <Button
              size="sm"
              onClick={() => onMarkVisited(place.id)}
              className="rounded-full gap-1.5 font-bold bg-primary hover:bg-primary/90 shadow-md shadow-primary/25"
            >
              Concluído! <PartyPopper className="h-3.5 w-3.5" />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
