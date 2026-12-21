import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Chip } from "@/components/Chip";
import { categoryStyles } from "@/components/category-style";
import { toSafeUrl } from "@/lib/links";
import { cn } from "@/lib/utils";
import {
  CATEGORY_ORDER,
  type MidiaGenre,
  type MidiaType,
  type Place,
  type PlaceCategory,
  categoryLabels,
  midiaGenreLabels,
  midiaTypeLabels,
  subTypeLabelsByCategory,
  subTypeTitles,
} from "@/types/place";

/** Valores do formulário; campos vazios saem como `undefined`. */
export interface PlaceFormValues {
  name: string;
  category: PlaceCategory;
  subType?: string;
  midiaType?: MidiaType;
  midiaGenre?: MidiaGenre;
  embedUrl?: string;
  location?: string;
  notes?: string;
}

interface PlaceFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Item em edição; sem ele o formulário cria um novo. */
  place?: Place | null;
  defaultCategory?: PlaceCategory;
  onSubmit: (values: PlaceFormValues) => void;
}

const linkCopy: Record<PlaceCategory, { label: string; placeholder: string }> = {
  restaurante: { label: "Instagram ou site", placeholder: "instagram.com/..." },
  experiencia: { label: "Link", placeholder: "Site, ingressos, programação..." },
  midia: { label: "Link do trailer", placeholder: "youtube.com/watch?v=..." },
  viagem: { label: "Link", placeholder: "Roteiro, hospedagem, passagens..." },
};

const labelClass = "text-sm font-semibold";
const optional = <span className="font-medium text-muted-foreground"> (opcional)</span>;
const inputClass = "h-12 rounded-xl text-base";

export function PlaceFormDialog({ open, onOpenChange, place, defaultCategory = "restaurante", onSubmit }: PlaceFormDialogProps) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState<PlaceCategory>(defaultCategory);
  const [subType, setSubType] = useState<string | undefined>();
  const [midiaType, setMidiaType] = useState<MidiaType | undefined>();
  const [midiaGenre, setMidiaGenre] = useState<MidiaGenre | undefined>();
  const [embedUrl, setEmbedUrl] = useState("");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Reinicia os campos sempre que o diálogo abre.
  useEffect(() => {
    if (!open) return;
    const initialCategory = place?.category ?? defaultCategory;
    setName(place?.name ?? "");
    setCategory(initialCategory);
    setSubType(place?.subType);
    setMidiaType(place?.midiaType ?? (initialCategory === "midia" ? "filme" : undefined));
    setMidiaGenre(place?.midiaGenre);
    setEmbedUrl(place?.embedUrl ?? "");
    setLocation(place?.location ?? "");
    setNotes(place?.notes ?? "");
    setSubmitted(false);
  }, [open, place, defaultCategory]);

  const isEditing = !!place;
  const linkInvalid = embedUrl.trim() !== "" && !toSafeUrl(embedUrl);
  const nameInvalid = submitted && name.trim() === "";
  const subLabels = subTypeLabelsByCategory[category];

  const changeCategory = (next: PlaceCategory) => {
    if (next === category) return;
    setCategory(next);
    setSubType(undefined);
    setMidiaType(next === "midia" ? "filme" : undefined);
    setMidiaGenre(undefined);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
    if (!name.trim() || linkInvalid) return;
    onSubmit({
      name: name.trim(),
      category,
      subType: category !== "midia" ? subType : undefined,
      midiaType: category === "midia" ? midiaType : undefined,
      midiaGenre: category === "midia" ? midiaGenre : undefined,
      embedUrl: toSafeUrl(embedUrl) ?? undefined,
      location: category !== "midia" ? location.trim() || undefined : undefined,
      notes: notes.trim() || undefined,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92dvh] gap-5 overflow-y-auto rounded-3xl p-5 sm:max-w-lg sm:p-6">
        <DialogHeader className="pr-8 text-left">
          <DialogTitle className="text-xl font-bold tracking-tight">{isEditing ? "Editar item" : "Novo item"}</DialogTitle>
          <DialogDescription>{isEditing ? "Ajuste o que mudou." : "O que vocês querem fazer juntos?"}</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <div role="radiogroup" aria-label="Categoria" className="grid grid-cols-4 gap-2">
            {CATEGORY_ORDER.map((cat) => {
              const style = categoryStyles[cat];
              const selected = cat === category;
              return (
                <button
                  key={cat}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => changeCategory(cat)}
                  className={cn(
                    "flex h-[76px] flex-col items-center justify-center gap-1.5 rounded-2xl border-2 px-1 text-center text-[12.5px] leading-tight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    selected ? cn(style.selected, "font-bold") : "border-border bg-card font-semibold text-foreground/85 hover:border-foreground/30",
                  )}
                >
                  <style.Icon className={cn("h-[22px] w-[22px]", !selected && style.text)} aria-hidden />
                  {categoryLabels[cat]}
                </button>
              );
            })}
          </div>

          <div className="space-y-2">
            <label htmlFor="place-name" className={labelClass}>
              Nome
            </label>
            <Input
              id="place-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={category === "midia" ? "Ex.: Vidas Passadas" : "Ex.: Cafeteria Santo Grão"}
              maxLength={120}
              autoComplete="off"
              aria-invalid={nameInvalid}
              aria-describedby={nameInvalid ? "place-name-error" : undefined}
              className={cn(inputClass, nameInvalid && "border-destructive")}
            />
            {nameInvalid && (
              <p id="place-name-error" className="text-sm font-medium text-destructive">
                Informe um nome.
              </p>
            )}
          </div>

          {subLabels && (
            <div role="group" aria-label={subTypeTitles[category]} className="space-y-2">
              <span className={labelClass}>
                {subTypeTitles[category]}
                {optional}
              </span>
              <div className="flex flex-wrap gap-2">
                {Object.entries(subLabels).map(([key, label]) => (
                  <Chip
                    key={key}
                    size="sm"
                    label={label}
                    active={subType === key}
                    onClick={() => setSubType(subType === key ? undefined : key)}
                    activeClassName={categoryStyles[category].active}
                  />
                ))}
              </div>
            </div>
          )}

          {category === "midia" && (
            <>
              <div role="group" aria-label="Formato" className="space-y-2">
                <span className={labelClass}>Formato</span>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(midiaTypeLabels).map(([key, label]) => (
                    <Chip
                      key={key}
                      size="sm"
                      label={label}
                      active={midiaType === key}
                      onClick={() => setMidiaType(key as MidiaType)}
                      activeClassName={categoryStyles.midia.active}
                    />
                  ))}
                </div>
              </div>
              <div role="group" aria-label="Gênero" className="space-y-2">
                <span className={labelClass}>
                  Gênero
                  {optional}
                </span>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(midiaGenreLabels).map(([key, label]) => (
                    <Chip
                      key={key}
                      size="sm"
                      label={label}
                      active={midiaGenre === key}
                      onClick={() => setMidiaGenre(midiaGenre === key ? undefined : (key as MidiaGenre))}
                      activeClassName={categoryStyles.midia.active}
                    />
                  ))}
                </div>
              </div>
            </>
          )}

          {category !== "midia" && (
            <div className="space-y-2">
              <label htmlFor="place-location" className={labelClass}>
                Onde?
                {optional}
              </label>
              <Input
                id="place-location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Bairro, cidade ou endereço"
                maxLength={160}
                autoComplete="off"
                className={inputClass}
              />
            </div>
          )}

          <div className="space-y-2">
            <label htmlFor="place-link" className={labelClass}>
              {linkCopy[category].label}
              {optional}
            </label>
            <Input
              id="place-link"
              type="url"
              inputMode="url"
              value={embedUrl}
              onChange={(e) => setEmbedUrl(e.target.value)}
              placeholder={linkCopy[category].placeholder}
              autoComplete="off"
              aria-invalid={linkInvalid}
              aria-describedby={linkInvalid ? "place-link-error" : undefined}
              className={cn(inputClass, linkInvalid && "border-destructive")}
            />
            {linkInvalid && (
              <p id="place-link-error" className="text-sm font-medium text-destructive">
                Esse link não parece válido.
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="place-notes" className={labelClass}>
              Anotações
              {optional}
            </label>
            <Textarea
              id="place-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Algo para lembrar na hora"
              rows={2}
              maxLength={1000}
              className="resize-none rounded-xl text-base"
            />
          </div>

          <div className="flex gap-2.5 pt-1">
            <Button type="button" variant="outline" className="h-12 flex-1 rounded-xl font-semibold" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit" className="h-12 flex-[2] rounded-xl text-base font-semibold">
              {isEditing ? "Salvar" : "Adicionar à lista"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
