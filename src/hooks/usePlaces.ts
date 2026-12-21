import { useCallback, useMemo } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { newId } from "@/lib/id";
import type { Place } from "@/types/place";

const PLACES_KEY = ["places"] as const;
const MUTATION_KEY = ["places", "mutation"] as const;

/** Campos editáveis. `null` remove o campo no servidor. */
export type PlacePatch = Partial<
  Pick<Place, "name" | "category" | "visited"> & {
    subType: string | null;
    midiaType: Place["midiaType"] | null;
    midiaGenre: Place["midiaGenre"] | null;
    embedUrl: string | null;
    location: string | null;
    notes: string | null;
    rating: number | null;
  }
>;

export type NewPlace = Omit<Place, "id" | "dateChange" | "visited" | "createdAt" | "completedAt" | "rating"> &
  Partial<Pick<Place, "visited" | "rating">>;

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
  });
  if (!response.ok) {
    let message = `Erro ${response.status}`;
    try {
      const body = await response.json();
      if (body?.error) message = body.error;
    } catch {
      /* corpo vazio */
    }
    throw new Error(message);
  }
  return response.json() as Promise<T>;
}

const fetchPlaces = () => request<Place[]>("/api/places", { cache: "no-store" });

/** Aplica um patch local (otimista) respeitando as mesmas regras do servidor. */
function applyPatch(place: Place, patch: PlacePatch): Place {
  const next: Place = { ...place, dateChange: new Date().toISOString() };
  const record = next as unknown as Record<string, unknown>;
  for (const [key, value] of Object.entries(patch)) {
    if (value === null || value === "") delete record[key];
    else record[key] = value;
  }
  if (patch.visited === true) next.completedAt = next.dateChange;
  if (patch.visited === false) {
    delete next.rating;
    delete next.completedAt;
  }
  return next;
}

/**
 * Lista de itens com atualizações otimistas: a tela responde na hora e volta ao
 * estado anterior (com aviso) se o servidor recusar a alteração.
 */
export function usePlaces(initialPlaces?: Place[] | null) {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: PLACES_KEY,
    queryFn: fetchPlaces,
    initialData: initialPlaces ?? undefined,
  });

  const snapshot = async () => {
    await queryClient.cancelQueries({ queryKey: PLACES_KEY });
    return queryClient.getQueryData<Place[]>(PLACES_KEY) ?? [];
  };
  const rollback = (previous?: Place[]) => {
    if (previous) queryClient.setQueryData(PLACES_KEY, previous);
  };
  const replace = (place: Place) =>
    queryClient.setQueryData<Place[]>(PLACES_KEY, (list = []) => list.map((p) => (p.id === place.id ? place : p)));

  const add = useMutation({
    mutationKey: MUTATION_KEY,
    mutationFn: ({ dateChange: _ignored, ...body }: Place) =>
      request<{ place: Place }>("/api/places", { method: "POST", body: JSON.stringify(body) }),
    onMutate: async (place) => {
      const previous = await snapshot();
      queryClient.setQueryData<Place[]>(PLACES_KEY, [place, ...previous]);
      return { previous };
    },
    onSuccess: ({ place }) => replace(place),
    onError: (error, _place, context) => {
      rollback(context?.previous);
      toast.error("Não foi possível adicionar", { description: error.message });
    },
  });

  const update = useMutation({
    mutationKey: MUTATION_KEY,
    mutationFn: ({ id, patch }: { id: string; patch: PlacePatch }) =>
      request<{ place: Place }>(`/api/places/${id}`, { method: "PATCH", body: JSON.stringify(patch) }),
    onMutate: async ({ id, patch }) => {
      const previous = await snapshot();
      queryClient.setQueryData<Place[]>(
        PLACES_KEY,
        previous.map((p) => (p.id === id ? applyPatch(p, patch) : p)),
      );
      return { previous };
    },
    onSuccess: ({ place }) => replace(place),
    onError: (error, _vars, context) => {
      rollback(context?.previous);
      toast.error("Não foi possível salvar a alteração", { description: error.message });
    },
  });

  const remove = useMutation({
    mutationKey: MUTATION_KEY,
    mutationFn: (id: string) => request<{ ok: true }>(`/api/places/${id}`, { method: "DELETE" }),
    onMutate: async (id) => {
      const previous = await snapshot();
      queryClient.setQueryData<Place[]>(
        PLACES_KEY,
        previous.filter((p) => p.id !== id),
      );
      return { previous };
    },
    onError: (error, _id, context) => {
      rollback(context?.previous);
      toast.error("Não foi possível excluir", { description: error.message });
    },
  });

  const places = query.data;

  const addPlace = useCallback(
    (input: NewPlace): Place => {
      const now = new Date().toISOString();
      const visited = input.visited ?? false;
      const place: Place = {
        ...input,
        id: newId(),
        visited,
        createdAt: now,
        dateChange: now,
        ...(visited ? { completedAt: now } : {}),
      };
      add.mutate(place);
      return place;
    },
    [add],
  );

  const updatePlace = useCallback((id: string, patch: PlacePatch) => update.mutate({ id, patch }), [update]);

  const markVisited = useCallback(
    (id: string, rating: number | null, notes?: string) =>
      update.mutate({ id, patch: { visited: true, rating, ...(notes ? { notes } : {}) } }),
    [update],
  );

  const moveToWishlist = useCallback((id: string) => update.mutate({ id, patch: { visited: false } }), [update]);

  const updateRating = useCallback((id: string, rating: number) => update.mutate({ id, patch: { rating } }), [update]);

  /** Exclui e oferece "Desfazer" (recria o item com o mesmo id e dados). */
  const deletePlace = useCallback(
    (id: string) => {
      const place = queryClient.getQueryData<Place[]>(PLACES_KEY)?.find((p) => p.id === id);
      remove.mutate(id);
      if (place) {
        toast(`"${place.name}" foi excluído`, {
          duration: 6000,
          action: { label: "Desfazer", onClick: () => add.mutate(place) },
        });
      }
    },
    [queryClient, remove, add],
  );

  const { wishlist, visited } = useMemo(
    () => ({
      wishlist: (places ?? []).filter((p) => !p.visited),
      visited: (places ?? []).filter((p) => p.visited),
    }),
    [places],
  );

  return {
    places: places ?? [],
    wishlist,
    visited,
    isLoading: query.isLoading,
    isError: query.isError && !places,
    refetch: query.refetch,
    addPlace,
    updatePlace,
    markVisited,
    moveToWishlist,
    updateRating,
    deletePlace,
  };
}
