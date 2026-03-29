import { useState } from "react";
import { Plus, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type {
  Place,
  PlaceCategory,
  MidiaType,
  MidiaGenre,
} from "@/types/place";
import {
  restauranteSubTypeLabels,
  experienciaSubTypeLabels,
  midiaTypeLabels,
  midiaGenreLabels,
  travelTypeLabels,
} from "@/types/place";

interface AddPlaceDialogProps {
  onAdd: (place: Omit<Place, "id" | "dateChange">) => void;
}

export function AddPlaceDialog({ onAdd }: AddPlaceDialogProps) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [category, setCategory] = useState<PlaceCategory>("restaurante");
  const [embedUrl, setembedUrl] = useState("");
  const [subType, setSubType] = useState("");
  const [midiaType, setMidiaType] = useState<MidiaType>("filme");
  const [midiaGenre, setMidiaGenre] = useState<MidiaGenre>("drama");

  const reset = () => {
    setName("");
    setCategory("restaurante");
    setembedUrl("");
    setSubType("");
    setMidiaType("filme");
    setMidiaGenre("drama");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd({
      name: name.trim(),
      category,
      embedUrl: embedUrl.trim(),
      visited: false,
      subType: subType || undefined,
      midiaType: category === "midia" ? midiaType : undefined,
      midiaGenre: category === "midia" ? midiaGenre : undefined,
    });
    reset();
    setOpen(false);
  };

  const linkLabel =
    category === "restaurante"
      ? "Link do Instagram"
      : category === "midia"
        ? "Link do Trailer"
        : null;

  const linkPlaceholder =
    category === "restaurante"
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
          <DialogDescription>
            Adicione algo que você quer explorar! 🚀
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="font-bold">
              Nome
            </Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nome"
              required
              className="rounded-xl"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="category" className="font-bold">
              Categoria
            </Label>
            <Select
              value={category}
              onValueChange={(v) => {
                setCategory(v as PlaceCategory);
                setSubType("");
              }}
            >
              <SelectTrigger className="rounded-xl">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="rounded-xl">
                <SelectItem value="restaurante">
                  ☕ Restaurantes e Cafeterias
                </SelectItem>
                <SelectItem value="experiencia">✨ Experiências</SelectItem>
                <SelectItem value="midia">🎬 Filmes / Séries</SelectItem>
                <SelectItem value="viagem">✈️ Viagens</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Subcategory fields */}
          {category === "restaurante" && (
            <div className="space-y-2">
              <Label className="font-bold">Tipo de lugar</Label>
              <Select value={subType} onValueChange={setSubType}>
                <SelectTrigger className="rounded-xl">
                  <SelectValue placeholder="Selecione..." />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  {Object.entries(restauranteSubTypeLabels).map(([k, v]) => (
                    <SelectItem key={k} value={k}>
                      {v}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {category === "experiencia" && (
            <div className="space-y-2">
              <Label className="font-bold">Tipo de experiência</Label>
              <Select value={subType} onValueChange={setSubType}>
                <SelectTrigger className="rounded-xl">
                  <SelectValue placeholder="Selecione..." />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  {Object.entries(experienciaSubTypeLabels).map(([k, v]) => (
                    <SelectItem key={k} value={k}>
                      {v}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {category === "viagem" && (
            <div className="space-y-2">
              <Label className="font-bold">Tipo de viagem</Label>
              <Select value={subType} onValueChange={setSubType}>
                <SelectTrigger className="rounded-xl">
                  <SelectValue placeholder="Selecione..." />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  {Object.entries(travelTypeLabels).map(([k, v]) => (
                    <SelectItem key={k} value={k}>
                      {v}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {category === "midia" && (
            <>
              <div className="space-y-2">
                <Label className="font-bold">Tipo</Label>
                <Select
                  value={midiaType}
                  onValueChange={(v) => setMidiaType(v as MidiaType)}
                >
                  <SelectTrigger className="rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    {Object.entries(midiaTypeLabels).map(([k, v]) => (
                      <SelectItem key={k} value={k}>
                        {v}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="font-bold">Gênero</Label>
                <Select
                  value={midiaGenre}
                  onValueChange={(v) => setMidiaGenre(v as MidiaGenre)}
                >
                  <SelectTrigger className="rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    {Object.entries(midiaGenreLabels).map(([k, v]) => (
                      <SelectItem key={k} value={k}>
                        {v}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </>
          )}

          {linkLabel && (
            <div className="space-y-2">
              <Label htmlFor="link" className="font-bold">
                {linkLabel}
              </Label>
              <Input
                id="link"
                value={embedUrl}
                onChange={(e) => setembedUrl(e.target.value)}
                placeholder={linkPlaceholder}
                className="rounded-xl"
              />
            </div>
          )}
          <Button
            type="submit"
            className="w-full rounded-xl font-bold shadow-md shadow-primary/25"
          >
            Adicionar ✨
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
