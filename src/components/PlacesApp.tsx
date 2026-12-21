"use client";

import { useCallback, useDeferredValue, useMemo, useState } from "react";
import { Heart, Plus, RotateCw, Shuffle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { FilterBar } from "@/components/FilterBar";
import { PlaceCard } from "@/components/PlaceCard";
import { PlaceFormDialog, type PlaceFormValues } from "@/components/PlaceFormDialog";
import { RatingDialog } from "@/components/RatingDialog";
import { SurpriseDialog } from "@/components/SurpriseDialog";
import { ThemeToggle } from "@/components/ThemeToggle";
import { TrailerDialog } from "@/components/TrailerDialog";
import { usePlaces } from "@/hooks/usePlaces";
import {
  DEFAULT_FILTERS,
  clearFilters,
  computeFacetCounts,
  filterPlaces,
  hasActiveFilters,
  pickRandom,
  sortPlaces,
  type Filters,
  type Status,
} from "@/lib/filters";
import { cn } from "@/lib/utils";
import type { Place, PlaceCategory } from "@/types/place";

interface PlacesAppProps {
  /** Lista carregada no servidor, para a primeira pintura já vir com dados. */
  initialPlaces: Place[] | null;
}

type Editor = { place: Place | null } | null;

export function PlacesApp({ initialPlaces }: PlacesAppProps) {
  const { places, wishlist, visited, isLoading, isError, refetch, addPlace, updatePlace, markVisited, moveToWishlist, updateRating, deletePlace } =
    usePlaces(initialPlaces);

  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [editor, setEditor] = useState<Editor>(null);
  const [ratingId, setRatingId] = useState<string | null>(null);
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [trailerId, setTrailerId] = useState<string | null>(null);

  // A digitação na busca não trava a lista: o filtro roda com o valor "adiado".
  const deferredFilters = useDeferredValue(filters);

  const visible = useMemo(
    () => sortPlaces(filterPlaces(places, deferredFilters), deferredFilters.sort),
    [places, deferredFilters],
  );
  const counts = useMemo(() => computeFacetCounts(places, deferredFilters), [places, deferredFilters]);

  const isWishlist = filters.status === "wishlist";
  const filtersActive = hasActiveFilters(filters);
  const byId = useMemo(() => new Map(places.map((p) => [p.id, p])), [places]);
  const ratingPlace = ratingId ? byId.get(ratingId) : undefined;
  const pickedPlace = pickedId ? byId.get(pickedId) : undefined;
  const trailerPlace = trailerId ? byId.get(trailerId) : undefined;

  const patchFilters = useCallback((patch: Partial<Filters>) => setFilters((f) => ({ ...f, ...patch })), []);

  const changeCategory = useCallback(
    (category: PlaceCategory | "all") =>
      setFilters((f) => ({ ...f, category, subType: "all", midiaType: "all", genre: "all" })),
    [],
  );

  const changeStatus = useCallback((status: Status) => {
    setFilters((f) => ({
      ...DEFAULT_FILTERS,
      status,
      query: f.query,
      category: f.category,
      sort: f.sort === "rating" && status === "wishlist" ? "recent" : f.sort,
    }));
  }, []);

  // Ações dos cards (identidade estável para o React.memo funcionar).
  const handleComplete = useCallback((place: Place) => setRatingId(place.id), []);
  const handleEdit = useCallback((place: Place) => setEditor({ place }), []);
  const handleTrailer = useCallback((place: Place) => setTrailerId(place.id), []);
  const handleMoveToWishlist = useCallback(
    (id: string) => {
      moveToWishlist(id);
      toast("Voltou para “Queremos”");
    },
    [moveToWishlist],
  );

  const handleFormSubmit = (values: PlaceFormValues) => {
    if (editor?.place) {
      updatePlace(editor.place.id, {
        name: values.name,
        category: values.category,
        subType: values.subType ?? null,
        midiaType: values.midiaType ?? null,
        midiaGenre: values.midiaGenre ?? null,
        embedUrl: values.embedUrl ?? null,
        location: values.location ?? null,
        notes: values.notes ?? null,
      });
      toast.success("Alterações salvas");
      return;
    }
    addPlace(values);
    // Garante que o item novo apareça, mesmo com filtros ativos.
    setFilters((f) => ({ ...clearFilters(f), status: "wishlist" }));
    toast.success("Adicionado à lista");
  };

  const handleConfirmRating = (rating: number | null) => {
    if (!ratingPlace) return;
    const { id, name } = ratingPlace;
    markVisited(id, rating);
    setRatingId(null);
    setPickedId(null);
    toast.success(`${name} concluído!`, {
      duration: 6000,
      action: { label: "Desfazer", onClick: () => moveToWishlist(id) },
    });
  };

  const handlePick = () => {
    const chosen = pickRandom(visible, (p) => p.id === pickedId);
    if (chosen) setPickedId(chosen.id);
  };

  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-30 border-b bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-[11px] bg-primary text-primary-foreground">
              <Heart className="h-5 w-5 fill-current" aria-hidden />
            </span>
            <h1 className="text-xl font-bold tracking-tight">Nossa Lista</h1>
          </div>
          <div className="flex items-center gap-1.5">
            <ThemeToggle />
            <Button
              onClick={() => setEditor({ place: null })}
              className="hidden h-11 gap-2 rounded-full px-5 font-semibold shadow-md shadow-primary/25 sm:inline-flex"
            >
              <Plus className="h-[18px] w-[18px]" aria-hidden /> Adicionar
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-4 px-4 pb-28 pt-5 sm:px-6 sm:pb-16">
        <div role="tablist" aria-label="Status dos itens" className="flex gap-1 rounded-2xl bg-muted p-1">
          {(
            [
              ["wishlist", "Queremos", wishlist.length],
              ["visited", "Realizamos", visited.length],
            ] as const
          ).map(([status, label, total]) => (
            <button
              key={status}
              type="button"
              role="tab"
              id={`tab-${status}`}
              aria-selected={filters.status === status}
              aria-controls="places-panel"
              onClick={() => changeStatus(status)}
              className={cn(
                "h-11 flex-1 rounded-xl text-[15px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                filters.status === status ? "bg-card shadow-sm" : "text-foreground/80 hover:text-foreground",
              )}
            >
              {label} <span className="font-medium text-muted-foreground">({total})</span>
            </button>
          ))}
        </div>

        <FilterBar filters={filters} counts={counts} onChange={patchFilters} onCategoryChange={changeCategory} />

        <div id="places-panel" role="tabpanel" aria-labelledby={`tab-${filters.status}`} className="space-y-4">
          <div className="flex min-h-10 flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <p aria-live="polite" className="text-sm font-medium text-muted-foreground">
                {visible.length === 1 ? "1 item" : `${visible.length} itens`}
              </p>
              {filtersActive && (
                <button
                  type="button"
                  onClick={() => setFilters(clearFilters)}
                  className="rounded px-1 py-2 text-sm font-semibold text-primary underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Limpar filtros
                </button>
              )}
            </div>
            {isWishlist && visible.length > 0 && (
              <Button variant="outline" onClick={handlePick} className="h-10 gap-2 rounded-full px-4 font-semibold">
                <Shuffle className="h-4 w-4 text-primary" aria-hidden /> Sortear um
              </Button>
            )}
          </div>

          {isLoading ? (
            <ListSkeleton />
          ) : isError ? (
            <EmptyState
              title="Não deu para carregar a lista"
              text="Verifique a conexão com o banco de dados e tente de novo."
              action={
                <Button onClick={() => refetch()} className="h-11 gap-2 rounded-full px-5 font-semibold">
                  <RotateCw className="h-4 w-4" aria-hidden /> Tentar de novo
                </Button>
              }
            />
          ) : visible.length === 0 ? (
            <EmptyState
              title={filtersActive ? "Nada com esses filtros" : isWishlist ? "A lista está vazia" : "Nada realizado ainda"}
              text={
                filtersActive
                  ? "Tente outra busca ou remova algum filtro para ver mais itens."
                  : isWishlist
                    ? "Toque em Adicionar para guardar o primeiro lugar, filme ou viagem."
                    : "Quando concluírem algo da lista, ele aparece aqui com a nota de vocês."
              }
              action={
                filtersActive ? (
                  <Button onClick={() => setFilters(clearFilters)} className="h-11 rounded-full px-5 font-semibold">
                    Limpar filtros
                  </Button>
                ) : isWishlist ? (
                  <Button onClick={() => setEditor({ place: null })} className="h-11 gap-2 rounded-full px-5 font-semibold">
                    <Plus className="h-4 w-4" aria-hidden /> Adicionar item
                  </Button>
                ) : undefined
              }
            />
          ) : (
            <div className="grid gap-3.5 md:grid-cols-2">
              {visible.map((place) => (
                <PlaceCard
                  key={place.id}
                  place={place}
                  onComplete={handleComplete}
                  onEdit={handleEdit}
                  onMoveToWishlist={handleMoveToWishlist}
                  onDelete={deletePlace}
                  onRate={updateRating}
                  onTrailer={handleTrailer}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      <Button
        onClick={() => setEditor({ place: null })}
        aria-label="Adicionar item"
        className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 z-30 h-14 w-14 rounded-full p-0 shadow-lg shadow-primary/40 sm:hidden"
      >
        <Plus className="h-6 w-6" />
      </Button>

      <PlaceFormDialog
        open={!!editor}
        onOpenChange={(open) => !open && setEditor(null)}
        place={editor?.place}
        defaultCategory={filters.category === "all" ? "restaurante" : filters.category}
        onSubmit={handleFormSubmit}
      />
      <RatingDialog
        open={!!ratingPlace}
        placeName={ratingPlace?.name ?? ""}
        onConfirm={handleConfirmRating}
        onCancel={() => setRatingId(null)}
      />
      <SurpriseDialog
        place={ratingPlace ? null : (pickedPlace ?? null)}
        onAnother={handlePick}
        onComplete={(place) => setRatingId(place.id)}
        onClose={() => setPickedId(null)}
      />
      <TrailerDialog place={trailerPlace ?? null} onClose={() => setTrailerId(null)} />
    </div>
  );
}

function EmptyState({ title, text, action }: { title: string; text: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-3xl border border-dashed bg-card px-6 py-14 text-center">
      <h2 className="text-lg font-bold">{title}</h2>
      <p className="max-w-sm text-sm text-muted-foreground">{text}</p>
      {action && <div className="pt-3">{action}</div>}
    </div>
  );
}

function ListSkeleton() {
  return (
    <div className="grid gap-3.5 md:grid-cols-2" aria-busy="true" aria-label="Carregando">
      {Array.from({ length: 4 }, (_, i) => (
        <div key={i} className="flex gap-3.5 rounded-2xl border bg-card p-4">
          <Skeleton className="h-11 w-11 shrink-0 rounded-xl" />
          <div className="flex-1 space-y-2.5">
            <Skeleton className="h-5 w-2/3" />
            <Skeleton className="h-5 w-1/3 rounded-full" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </div>
      ))}
    </div>
  );
}
