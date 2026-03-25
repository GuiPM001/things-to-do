"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { usePlaces } from "@/hooks/usePlaces";
import { PlaceCard } from "@/components/PlaceCard";
import { AddPlaceDialog } from "@/components/AddPlaceDialog";
import { RatingDialog } from "@/components/RatingDialog";
import { CategoryFilter } from "@/components/CategoryFilter";
import type { PlaceCategory } from "@/types/place";

const Index = () => {
  const { wishlist, visited, isLoading, addPlace, deletePlace, markVisited, updateRating } = usePlaces();
  const [filter, setFilter] = useState<PlaceCategory | "all">("all");
  const [ratingTarget, setRatingTarget] = useState<string | null>(null);

  const ratingPlace = wishlist.find((p) => p.id === ratingTarget);

  const filteredWishlist = filter === "all" ? wishlist : wishlist.filter((p) => p.category === filter);
  const filteredVisited = filter === "all" ? visited : visited.filter((p) => p.category === filter);

  const handleMarkVisited = (id: string) => setRatingTarget(id);

  const handleConfirmRating = (rating: number) => {
    if (ratingTarget) {
      markVisited(ratingTarget, rating);
      setRatingTarget(null);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="text-2xl">✨</span>
            <h1 className="text-xl font-extrabold tracking-tight text-foreground">
              Minha Lista
            </h1>
          </div>
          <AddPlaceDialog onAdd={addPlace} />
        </div>
      </header>

      {/* Loading State Overlay */}
      {isLoading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/50 backdrop-blur-sm">
          <div className="flex flex-col items-center gap-4 p-6 bg-card rounded-2xl shadow-xl">
            <Sparkles className="h-8 w-8 animate-pulse text-amber-400" />
            <p className="font-semibold text-foreground">Carregando seus itens...</p>
          </div>
        </div>
      )}

      {/* Content */}
      <main className="max-w-3xl mx-auto px-4 py-8">
        <Tabs defaultValue="wishlist" className="space-y-6">
          <TabsList className="w-full grid grid-cols-2 rounded-2xl p-1">
            <TabsTrigger value="wishlist" className="gap-1.5 rounded-xl font-bold">
              🌟 Quero conhecer <span className="text-muted-foreground text-xs">({wishlist.length})</span>
            </TabsTrigger>
            <TabsTrigger value="visited" className="gap-1.5 rounded-xl font-bold">
              ✅ Já conheço <span className="text-muted-foreground text-xs">({visited.length})</span>
            </TabsTrigger>
          </TabsList>

          <CategoryFilter selected={filter} onChange={setFilter} />

          <TabsContent value="wishlist" className="space-y-4 mt-0">
            {filteredWishlist.length === 0 ? (
              <div className="text-center py-16 text-muted-foreground">
                <span className="text-5xl block mb-3">🎯</span>
                <p className="text-sm font-semibold">Nenhum item na lista ainda!</p>
                <p className="text-xs mt-1">Adicione algo que você quer explorar ✨</p>
              </div>
            ) : (
              filteredWishlist.map((place) => (
                <PlaceCard
                  key={place.id}
                  place={place}
                  onDelete={deletePlace}
                  onMarkVisited={handleMarkVisited}
                />
              ))
            )}
          </TabsContent>

          <TabsContent value="visited" className="space-y-4 mt-0">
            {filteredVisited.length === 0 ? (
              <div className="text-center py-16 text-muted-foreground">
                <span className="text-5xl block mb-3">🏆</span>
                <p className="text-sm font-semibold">Nenhum item concluído ainda</p>
                <p className="text-xs mt-1">Marque itens como concluídos para vê-los aqui 🎉</p>
              </div>
            ) : (
              filteredVisited.map((place) => (
                <PlaceCard
                  key={place.id}
                  place={place}
                  onDelete={deletePlace}
                  onUpdateRating={updateRating}
                />
              ))
            )}
          </TabsContent>
        </Tabs>
      </main>

      {/* Rating Dialog */}
      <RatingDialog
        open={!!ratingTarget}
        placeName={ratingPlace?.name ?? ""}
        onConfirm={handleConfirmRating}
        onCancel={() => setRatingTarget(null)}
      />
    </div>
  );
};

export default Index;
