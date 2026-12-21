import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { StarRating } from "@/components/StarRating";

interface RatingDialogProps {
  open: boolean;
  placeName: string;
  /** `null` conclui sem nota. */
  onConfirm: (rating: number | null) => void;
  onCancel: () => void;
}

export function RatingDialog({ open, placeName, onConfirm, onCancel }: RatingDialogProps) {
  const [rating, setRating] = useState(4);

  useEffect(() => {
    if (open) setRating(4);
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onCancel()}>
      <DialogContent className="rounded-3xl p-6 sm:max-w-sm">
        <DialogHeader className="items-center text-center sm:text-center">
          <DialogTitle className="text-xl font-bold tracking-tight">Como foi?</DialogTitle>
          <DialogDescription>
            Dê uma nota para <strong className="text-foreground">{placeName}</strong>
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col items-center gap-5 pt-1">
          <StarRating value={rating} onChange={setRating} size="lg" />
          <div className="flex w-full flex-col gap-2">
            <Button className="h-12 rounded-xl text-base font-semibold" onClick={() => onConfirm(rating)}>
              Concluir com {rating} {rating === 1 ? "estrela" : "estrelas"}
            </Button>
            <Button variant="ghost" className="h-11 rounded-xl font-semibold" onClick={() => onConfirm(null)}>
              Concluir sem nota
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
