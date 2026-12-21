import type { Metadata, Viewport } from "next";
import { DM_Sans } from "next/font/google";
import "../index.css";
import { Providers } from "@/components/Providers";

// Fonte self-hosted pelo Next (sem requisição externa em tempo de execução e sem CLS).
const dmSans = DM_Sans({ subsets: ["latin"], display: "swap", variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Nossa Lista",
  description: "Lugares, filmes, experiências e viagens para fazer juntos.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf8f5" },
    { media: "(prefers-color-scheme: dark)", color: "#151211" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className={dmSans.variable}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
