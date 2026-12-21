import { PlacesApp } from "@/components/PlacesApp";
import { listPlaces } from "@/lib/places-repo";
import type { Place } from "@/types/place";

// Lê do MongoDB a cada visita (nunca durante o build).
export const dynamic = "force-dynamic";

export default async function Page() {
  let initialPlaces: Place[] | null = null;
  try {
    initialPlaces = await listPlaces();
  } catch (error) {
    // A página continua abrindo; o cliente mostra o erro com "Tentar de novo".
    console.error("[page] Falha ao carregar itens do MongoDB:", error);
  }

  return <PlacesApp initialPlaces={initialPlaces} />;
}
