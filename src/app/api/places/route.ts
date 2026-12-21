import { NextResponse } from "next/server";
import { errorResponse } from "@/lib/api-errors";
import { createPlaceSchema } from "@/lib/place-schema";
import { createPlace, listPlaces } from "@/lib/places-repo";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "no-store" };

export async function GET() {
  try {
    const places = await listPlaces();
    return NextResponse.json(places, { headers: NO_STORE });
  } catch (error) {
    return errorResponse(error, "GET");
  }
}

export async function POST(request: Request) {
  try {
    const input = createPlaceSchema.parse(await request.json());
    const place = await createPlace(input);
    return NextResponse.json({ place }, { status: 201, headers: NO_STORE });
  } catch (error) {
    return errorResponse(error, "POST");
  }
}
