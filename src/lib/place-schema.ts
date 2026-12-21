import { z } from "zod";
import { toSafeUrl } from "@/lib/links";
import { CATEGORY_ORDER } from "@/types/place";

const category = z.enum(CATEGORY_ORDER);
const midiaType = z.enum(["filme", "serie", "anime"]);
const midiaGenre = z.enum([
  "terror",
  "suspense",
  "animacao",
  "comedia",
  "drama",
  "acao",
  "romance",
  "ficcao",
  "documentario",
  "outro",
]);

const id = z.string().regex(/^[\w-]{8,64}$/, "Identificador inválido");
const name = z.string().trim().min(1, "Informe um nome").max(120);
const subType = z.string().regex(/^[a-z_]{1,32}$/);
const rating = z.number().int().min(1).max(5);
const isoDate = z.string().datetime({ offset: true });

/** Texto opcional: string vazia vira `undefined`. */
const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .nullable()
    .transform((v) => v || undefined);

const optionalUrl = z
  .string()
  .trim()
  .max(500)
  .optional()
  .nullable()
  .transform((v, ctx) => {
    if (!v) return undefined;
    const safe = toSafeUrl(v);
    if (!safe) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Link inválido" });
      return z.NEVER;
    }
    return safe;
  });

/** Link em edição parcial: `null`/"" limpa o campo, ausente mantém. */
const patchUrl = z
  .string()
  .trim()
  .max(500)
  .nullable()
  .transform((v, ctx) => {
    if (!v) return null;
    const safe = toSafeUrl(v);
    if (!safe) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Link inválido" });
      return z.NEVER;
    }
    return safe;
  })
  .optional();

/** Criação. Aceita `id`, `visited` etc. para permitir "desfazer exclusão". */
export const createPlaceSchema = z
  .object({
    id: id.optional(),
    name,
    category,
    subType: subType.optional().nullable().transform((v) => v || undefined),
    midiaType: midiaType.optional().nullable().transform((v) => v || undefined),
    midiaGenre: midiaGenre.optional().nullable().transform((v) => v || undefined),
    embedUrl: optionalUrl,
    location: optionalText(160),
    notes: optionalText(1000),
    visited: z.boolean().default(false),
    rating: rating.optional().nullable().transform((v) => v ?? undefined),
    createdAt: isoDate.optional(),
    completedAt: isoDate.optional(),
  })
  .strict();

/** Edição parcial. `null` ou "" remove o campo. */
export const updatePlaceSchema = z
  .object({
    name: name.optional(),
    category: category.optional(),
    subType: subType.nullable().optional(),
    midiaType: midiaType.nullable().optional(),
    midiaGenre: midiaGenre.nullable().optional(),
    embedUrl: patchUrl,
    location: z.string().trim().max(160).nullable().optional(),
    notes: z.string().trim().max(1000).nullable().optional(),
    visited: z.boolean().optional(),
    rating: rating.nullable().optional(),
  })
  .strict();

export const placeIdSchema = id;

export type CreatePlaceInput = z.infer<typeof createPlaceSchema>;
export type UpdatePlaceInput = z.infer<typeof updatePlaceSchema>;
