import { useState, useEffect, useCallback } from "react";
import type { Place } from "@/types/place";

export function usePlaces() {
  const [places, setPlaces] = useState<Place[]>([]);
  const [isLoading, setIsLoading] = useState(true);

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

  // Função isolada para salvar dados na API de forma passiva (sem travar a UI)
  const savePlaces = async (newPlaces: Place[]) => {
    try {
      await fetch("/api/places", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ items: newPlaces }),
      });
    } catch (error) {
      console.error("Erro ao salvar dados na API:", error);
    }
  };

  const addPlace = useCallback((place: Omit<Place, "id">) => {
    setPlaces((prev) => {
      const updatedPlaces = [...prev, { ...place, id: crypto.randomUUID() }];
      savePlaces(updatedPlaces);
      return updatedPlaces;
    });
  }, []);

  const deletePlace = useCallback((id: string) => {
    setPlaces((prev) => {
      const updatedPlaces = prev.filter((p) => p.id !== id);
      savePlaces(updatedPlaces);
      return updatedPlaces;
    });
  }, []);

  const markVisited = useCallback((id: string, rating: number) => {
    setPlaces((prev) => {
      const updatedPlaces = prev.map((p) => (p.id === id ? { ...p, visited: true, rating } : p));
      savePlaces(updatedPlaces);
      return updatedPlaces;
    });
  }, []);

  const updateRating = useCallback((id: string, rating: number) => {
    setPlaces((prev) => {
      const updatedPlaces = prev.map((p) => (p.id === id ? { ...p, rating } : p));
      savePlaces(updatedPlaces);
      return updatedPlaces;
    });
  }, []);

  const wishlist = places.filter((p) => !p.visited);
  const visited = places.filter((p) => p.visited);

  return { places, wishlist, visited, isLoading, addPlace, deletePlace, markVisited, updateRating };
}
