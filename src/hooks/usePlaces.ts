import { useState, useEffect, useCallback, useRef } from "react";
import { createClient } from "@vercel/edge-config";
import type { Place } from "@/types/place";

const STORAGE_KEY = "places-app-data";

export function usePlaces() {
  const [places, setPlaces] = useState<Place[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const isInitialMount = useRef(true);

  // Load places from Edge Config on mount
  useEffect(() => {
    async function fetchPlaces() {
      try {
        const edgeConfigUrl = import.meta.env.VITE_EDGE_CONFIG;
        
        if (!edgeConfigUrl) {
          console.warn("Vercel Edge Config URL não configurada.");
          return;
        }

        // Utiliza o SDK oficial @vercel/edge-config para buscar
        const edgeConfig = createClient(edgeConfigUrl);
        const data = await edgeConfig.get<Place[]>(STORAGE_KEY);
        
        if (Array.isArray(data)) {
          setPlaces(data);
        }
      } catch (error) {
        console.error("Erro ao ler do Edge Config:", error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchPlaces();
  }, []);

  // Save places to Edge Config when they change
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    if (isLoading) return;

    async function savePlaces() {
      try {
        const edgeConfigId = import.meta.env.VITE_VERCEL_CONFIG_ID;
        const apiToken = import.meta.env.VITE_VERCEL_API_TOKEN;

        // O pacote @vercel/edge-config não oferece suporte a escrita no client-side
        // Portanto, a Rest API oficial deve ser usada para escrita/upsert
        await fetch(`https://api.vercel.com/v1/edge-config/${edgeConfigId}/items`, {
          method: 'PATCH',
          headers: {
            Authorization: `Bearer ${apiToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            items: [
              {
                operation: 'upsert',
                key: STORAGE_KEY,
                value: places,
              }
            ]
          })
        });
      } catch (error) {
        console.error("Erro ao salvar no Edge Config:", error);
      }
    }

    const timeout = setTimeout(savePlaces, 1000); // 1s debounce to avoid too many writes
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
