import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Maison de Beauté — Soin Personnalisé",
  description: "Découvrez votre routine beauté sur-mesure, inspirée des secrets ancestraux coréens et japonais.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
