import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "../index.css";
import { Providers } from "@/components/Providers";

const dmSans = DM_Sans({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Meus Lugares - Lista de Lugares Desejados e Visitados",
  description: "Organize seus lugares desejados e visitados com localização, categorias e avaliações.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={dmSans.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
