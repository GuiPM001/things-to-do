import { useState, useEffect, useCallback } from "react";
import type { Place } from "@/types/place";

const STORAGE_KEY = "places-app-data";

function loadPlaces(): Place[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function usePlaces() {
  const [places, setPlaces] = useState<Place[]>(loadPlaces);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(places));
  }, [places]);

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

  return { places, wishlist, visited, addPlace, deletePlace, markVisited, updateRating };
}
