import { NextResponse } from "next/server";
import { errorResponse } from "@/lib/api-errors";
import { placeIdSchema, updatePlaceSchema } from "@/lib/place-schema";
import { deletePlace, updatePlace } from "@/lib/places-repo";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "no-store" };

type Context = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Context) {
  try {
    const id = placeIdSchema.parse((await params).id);
    const input = updatePlaceSchema.parse(await request.json());
    const place = await updatePlace(id, input);
    if (!place) {
      return NextResponse.json({ error: "Item não encontrado" }, { status: 404 });
    }
    return NextResponse.json({ place }, { headers: NO_STORE });
  } catch (error) {
    return errorResponse(error, "PATCH");
  }
}

export async function DELETE(_request: Request, { params }: Context) {
  try {
    const id = placeIdSchema.parse((await params).id);
    // Idempotente: excluir algo que já não existe também é sucesso.
    await deletePlace(id);
    return NextResponse.json({ ok: true }, { headers: NO_STORE });
  } catch (error) {
    return errorResponse(error, "DELETE");
  }
}
