import { useState } from "react";
import { Plus, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription,
} from "@/components/ui/dialog";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import type { Place, PlaceCategory } from "@/types/place";

interface AddPlaceDialogProps {
  onAdd: (place: Omit<Place, "id">) => void;
}

export function AddPlaceDialog({ onAdd }: AddPlaceDialogProps) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [category, setCategory] = useState<PlaceCategory>("restaurante");
  const [location, setLocation] = useState("");
  const [instagramUrl, setInstagramUrl] = useState("");

  const reset = () => {
    setName("");
    setCategory("restaurante");
    setLocation("");
    setInstagramUrl("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd({ name: name.trim(), category, location: location.trim(), instagramUrl: instagramUrl.trim(), visited: false });
    reset();
    setOpen(false);
  };

  const linkLabel = category === "restaurante"
    ? "Link do Instagram"
    : category === "midia"
      ? "Link do Trailer"
      : null;

  const linkPlaceholder = category === "restaurante"
    ? "https://instagram.com/..."
    : "https://youtube.com/...";

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="rounded-full gap-2 font-bold shadow-md shadow-primary/25">
          <Plus className="h-4 w-4" /> Adicionar
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md rounded-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-lg font-extrabold">
            <Sparkles className="h-5 w-5 text-primary" /> Novo item
          </DialogTitle>
          <DialogDescription>Adicione algo que você quer explorar! 🚀</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="font-bold">Nome</Label>
            <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Nome" required className="rounded-xl" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="category" className="font-bold">Categoria</Label>
            <Select value={category} onValueChange={(v) => setCategory(v as PlaceCategory)}>
              <SelectTrigger className="rounded-xl"><SelectValue /></SelectTrigger>
              <SelectContent className="rounded-xl">
                <SelectItem value="restaurante">☕ Restaurantes e Cafeterias</SelectItem>
                <SelectItem value="experiencia">✨ Experiências</SelectItem>
                <SelectItem value="midia">🎬 Filmes / Séries</SelectItem>
              </SelectContent>
            </Select>
          </div>
          {category !== "midia" && (
            <div className="space-y-2">
              <Label htmlFor="location" className="font-bold">Localização</Label>
              <Input id="location" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Ex: Rua Augusta, São Paulo" className="rounded-xl" />
            </div>
          )}
          {linkLabel && (
            <div className="space-y-2">
              <Label htmlFor="link" className="font-bold">{linkLabel}</Label>
              <Input id="link" value={instagramUrl} onChange={(e) => setInstagramUrl(e.target.value)} placeholder={linkPlaceholder} className="rounded-xl" />
            </div>
          )}
          <Button type="submit" className="w-full rounded-xl font-bold shadow-md shadow-primary/25">
            Adicionar ✨
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
