import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh items-center justify-center px-6">
      <div className="space-y-3 text-center">
        <p className="text-5xl font-bold text-primary">404</p>
        <h1 className="text-xl font-bold">Página não encontrada</h1>
        <p className="text-sm text-muted-foreground">O endereço que você tentou abrir não existe.</p>
        <Link
          href="/"
          className="inline-flex h-11 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground"
        >
          Voltar para a lista
        </Link>
      </div>
    </main>
  );
}
