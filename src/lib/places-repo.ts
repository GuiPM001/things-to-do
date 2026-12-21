import { randomUUID } from "node:crypto";
import type { Collection } from "mongodb";
import { getDb } from "@/lib/mongodb";
import type { CreatePlaceInput, UpdatePlaceInput } from "@/lib/place-schema";
import type { MidiaGenre, MidiaType, Place, PlaceCategory } from "@/types/place";

/** Documento como é gravado no MongoDB (`_id` = id do item, datas como BSON Date). */
interface PlaceDoc {
  _id: string;
  name: string;
  category: PlaceCategory;
  subType?: string;
  midiaType?: MidiaType;
  midiaGenre?: MidiaGenre;
  embedUrl?: string;
  location?: string;
  notes?: string;
  visited: boolean;
  rating?: number;
  createdAt?: Date;
  completedAt?: Date;
  dateChange: Date;
}

const COLLECTION = "places";

let indexesReady: Promise<void> | null = null;

async function getCollection(): Promise<Collection<PlaceDoc>> {
  const db = await getDb();
  const collection = db.collection<PlaceDoc>(COLLECTION);
  if (!indexesReady) {
    indexesReady = collection
      .createIndex({ dateChange: -1 })
      .then(() => undefined)
      .catch((error) => {
        // Usuário sem permissão de createIndex não deve derrubar a leitura/escrita.
        console.warn("Não foi possível criar o índice de places:", error);
      });
  }
  await indexesReady;
  return collection;
}

function toPlace(doc: PlaceDoc): Place {
  const { _id, createdAt, completedAt, dateChange, ...rest } = doc;
  return {
    ...rest,
    id: _id,
    createdAt: createdAt?.toISOString(),
    completedAt: completedAt?.toISOString(),
    dateChange: dateChange.toISOString(),
  };
}

function definedEntries<T extends object>(obj: T): Partial<T> {
  return Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined)) as Partial<T>;
}

export async function listPlaces(): Promise<Place[]> {
  const collection = await getCollection();
  const docs = await collection.find({}).sort({ dateChange: -1 }).toArray();
  return docs.map(toPlace);
}

export async function createPlace(input: CreatePlaceInput): Promise<Place> {
  const collection = await getCollection();
  const now = new Date();
  const visited = input.visited ?? false;

  const doc: PlaceDoc = {
    ...(definedEntries({
      name: input.name,
      category: input.category,
      subType: input.subType,
      midiaType: input.midiaType,
      midiaGenre: input.midiaGenre,
      embedUrl: input.embedUrl,
      location: input.location,
      notes: input.notes,
      rating: visited ? input.rating : undefined,
    }) as Omit<PlaceDoc, "_id" | "visited" | "dateChange">),
    _id: input.id ?? randomUUID(),
    visited,
    createdAt: input.createdAt ? new Date(input.createdAt) : now,
    ...(visited ? { completedAt: input.completedAt ? new Date(input.completedAt) : now } : {}),
    dateChange: now,
  };

  await collection.insertOne(doc);
  return toPlace(doc);
}

const CLEARABLE_FIELDS = ["subType", "midiaType", "midiaGenre", "embedUrl", "location", "notes"] as const;

/** Atualização parcial. Retorna `null` se o item não existe. */
export async function updatePlace(id: string, input: UpdatePlaceInput): Promise<Place | null> {
  const collection = await getCollection();
  const now = new Date();
  const set: Record<string, unknown> = { dateChange: now };
  const unset: Record<string, ""> = {};

  if (input.name !== undefined) set.name = input.name;
  if (input.category !== undefined) set.category = input.category;

  for (const field of CLEARABLE_FIELDS) {
    const value = input[field];
    if (value === undefined) continue;
    if (value === null || value === "") unset[field] = "";
    else set[field] = value;
  }

  if (input.visited === false) {
    // Voltar para "Queremos" descarta a avaliação e a data de conclusão.
    set.visited = false;
    unset.rating = "";
    unset.completedAt = "";
  } else {
    if (input.visited === true) {
      set.visited = true;
      set.completedAt = now;
    }
    if (input.rating !== undefined) {
      if (input.rating === null) unset.rating = "";
      else set.rating = input.rating;
    }
  }

  const update: { $set: Record<string, unknown>; $unset?: Record<string, ""> } = { $set: set };
  if (Object.keys(unset).length > 0) update.$unset = unset;

  const doc = await collection.findOneAndUpdate({ _id: id }, update, { returnDocument: "after" });
  return doc ? toPlace(doc) : null;
}

export async function deletePlace(id: string): Promise<boolean> {
  const collection = await getCollection();
  const result = await collection.deleteOne({ _id: id });
  return result.deletedCount > 0;
}
