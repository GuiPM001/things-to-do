import { NextResponse } from "next/server";
import { ZodError } from "zod";

/** Converte qualquer erro em uma resposta JSON sem vazar detalhes internos. */
export function errorResponse(error: unknown, context: string) {
  if (error instanceof ZodError) {
    return NextResponse.json(
      {
        error: "Dados inválidos",
        issues: error.issues.map((i) => ({ path: i.path.join("."), message: i.message })),
      },
      { status: 400 },
    );
  }
  if (error instanceof SyntaxError) {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }
  if ((error as { code?: number })?.code === 11000) {
    return NextResponse.json({ error: "Este item já existe" }, { status: 409 });
  }
  console.error(`[api/places] ${context}:`, error);
  return NextResponse.json({ error: "Erro interno ao acessar o banco de dados" }, { status: 500 });
}
