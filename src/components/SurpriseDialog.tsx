import { Shuffle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { categoryStyles } from "@/components/category-style";
import { cn } from "@/lib/utils";
import { type Place, categoryLabels, getSubTypeLabel, midiaGenreLabels, midiaTypeLabels } from "@/types/place";

interface SurpriseDialogProps {
  place: Place | null;
  onAnother: () => void;
  onComplete: (place: Place) => void;
  onClose: () => void;
}

export function SurpriseDialog({ place, onAnother, onComplete, onClose }: SurpriseDialogProps) {
  const style = place ? categoryStyles[place.category] : null;
  const meta = place
    ? [
        categoryLabels[place.category],
        getSubTypeLabel(place),
        place.midiaType && midiaTypeLabels[place.midiaType],
        place.midiaGenre && midiaGenreLabels[place.midiaGenre],
        place.location,
      ]
        .filter(Boolean)
        .join(" · ")
    : "";

  return (
    <Dialog open={!!place} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="rounded-3xl p-6 sm:max-w-sm">
        {place && style && (
          <div className="flex flex-col items-center gap-4 pt-2 text-center">
            <DialogDescription className="text-[13px] font-bold uppercase tracking-widest text-primary">
              Hoje vocês vão de
            </DialogDescription>
            <div className={cn("flex h-16 w-16 items-center justify-center rounded-[20px]", style.tint, style.text)}>
              <style.Icon className="h-8 w-8" aria-hidden />
            </div>
            <div className="space-y-1.5">
              <DialogTitle className="text-2xl font-bold leading-tight tracking-tight [overflow-wrap:anywhere]">{place.name}</DialogTitle>
              <p className="text-sm text-muted-foreground">{meta}</p>
            </div>
            <div className="flex w-full flex-col gap-2 pt-2">
              <Button className="h-12 rounded-xl text-base font-semibold" onClick={() => onComplete(place)}>
                Bora! Marcar como feito
              </Button>
              <Button variant="outline" className="h-12 gap-2 rounded-xl font-semibold" onClick={onAnother}>
                <Shuffle className="h-4 w-4" aria-hidden /> Sortear outro
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
