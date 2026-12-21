import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { describeLink } from "@/lib/links";
import type { Place } from "@/types/place";

interface TrailerDialogProps {
  place: Place | null;
  onClose: () => void;
}

/** O player só é montado quando o diálogo abre: nenhum iframe pesado na lista. */
export function TrailerDialog({ place, onClose }: TrailerDialogProps) {
  const youtubeId = describeLink(place?.embedUrl)?.youtubeId;

  return (
    <Dialog open={!!place && !!youtubeId} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="gap-3 overflow-hidden rounded-3xl p-4 sm:max-w-2xl">
        <DialogTitle className="pr-8 text-lg font-bold">{place?.name}</DialogTitle>
        <DialogDescription className="sr-only">Trailer de {place?.name}</DialogDescription>
        {youtubeId && (
          <div className="aspect-video w-full overflow-hidden rounded-2xl bg-black">
            <iframe
              title={`Trailer de ${place?.name}`}
              src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
              className="h-full w-full border-0"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
