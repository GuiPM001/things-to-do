import { useState } from "react";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { StarRating } from "@/components/StarRating";

interface RatingDialogProps {
  open: boolean;
  placeName: string;
  onConfirm: (rating: number) => void;
  onCancel: () => void;
}

export function RatingDialog({ open, placeName, onConfirm, onCancel }: RatingDialogProps) {
  const [rating, setRating] = useState(3);

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onCancel()}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Qual sua nota?</DialogTitle>
          <DialogDescription>Avalie sua experiência em <strong>{placeName}</strong></DialogDescription>
        </DialogHeader>
        <div className="flex flex-col items-center gap-6 py-4">
          <StarRating value={rating} onChange={setRating} size="md" />
          <Button onClick={() => onConfirm(rating)} className="w-full">
            Confirmar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
