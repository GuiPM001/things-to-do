import { MapPin, Trash2, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StarRating } from "@/components/StarRating";
import { MapEmbed } from "@/components/MapEmbed";
import { InstagramEmbed } from "@/components/InstagramEmbed";
import { YouTubeEmbed } from "@/components/YouTubeEmbed";
import { type Place, categoryLabels, categoryIcons } from "@/types/place";

interface PlaceCardProps {
  place: Place;
  onDelete: (id: string) => void;
  onMarkVisited?: (id: string) => void;
  onUpdateRating?: (id: string, rating: number) => void;
}

export function PlaceCard({ place, onDelete, onMarkVisited, onUpdateRating }: PlaceCardProps) {
  return (
    <Card className="group overflow-hidden transition-shadow hover:shadow-md">
      <CardContent className="p-5 space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1.5 min-w-0">
            <h3 className="text-lg font-semibold leading-tight text-foreground truncate">
              {place.name}
            </h3>
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="secondary" className="text-xs font-normal">
                {categoryIcons[place.category]} {categoryLabels[place.category]}
              </Badge>
              {place.visited && place.rating && (
                <StarRating value={place.rating} onChange={(r) => onUpdateRating?.(place.id, r)} size="sm" />
              )}
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity hover:text-destructive"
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
        {place.category === "restaurante" && place.instagramUrl && (
          <InstagramEmbed url={place.instagramUrl} />
        )}

        {/* YouTube Embed for movies */}
        {place.category === "midia" && place.instagramUrl && (
          <YouTubeEmbed url={place.instagramUrl} />
        )}

        {/* Actions */}
        <div className="flex items-center justify-end pt-1">

          {!place.visited && onMarkVisited && (
            <Button
              size="sm"
              onClick={() => onMarkVisited(place.id)}
              className="rounded-full gap-1.5"
            >
              Concluído! <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
