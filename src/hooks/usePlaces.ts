import { useState, useEffect, useCallback, useRef } from "react";
import type { Place } from "@/types/place";

export function usePlaces() {
  const [places, setPlaces] = useState<Place[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const isInitialMount = useRef(true);

  // Load places from API (Redis via Next.js) on mount
  useEffect(() => {
    async function fetchPlaces() {
      try {
        const response = await fetch("/api/places");
        
        if (response.ok) {
          const data = await response.json();
          if (Array.isArray(data)) {
            setPlaces(data);
          }
        } else {
          console.error("Erro na resposta da API:", await response.text());
        }
      } catch (error) {
        console.error("Erro ao ler dados da API:", error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchPlaces();
  }, []);

  // Save places to API when they change
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    if (isLoading) return;

    async function savePlaces() {
      try {
        await fetch("/api/places", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ items: places }),
        });
      } catch (error) {
        console.error("Erro ao salvar dados na API:", error);
      }
    }

    const timeout = setTimeout(savePlaces, 1000); // 1s debounce
    return () => clearTimeout(timeout);
  }, [places, isLoading]);

  const addPlace = useCallback((place: Omit<Place, "id">) => {
    setPlaces((prev) => [...prev, { ...place, id: crypto.randomUUID() }]);
  }, []);

  const deletePlace = useCallback((id: string) => {
    setPlaces((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const markVisited = useCallback((id: string, rating: number) => {
    setPlaces((prev) =>
      prev.map((p) => (p.id === id ? { ...p, visited: true, rating } : p))
    );
  }, []);

  const updateRating = useCallback((id: string, rating: number) => {
    setPlaces((prev) =>
      prev.map((p) => (p.id === id ? { ...p, rating } : p))
    );
  }, []);

  const wishlist = places.filter((p) => !p.visited);
  const visited = places.filter((p) => p.visited);

  return { places, wishlist, visited, isLoading, addPlace, deletePlace, markVisited, updateRating };
}
