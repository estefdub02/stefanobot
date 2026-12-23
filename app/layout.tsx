import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Carta de Navidad 2026 · Ornella",
  description: "Una carta de cariño para Ornella Justiniano Olano",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full">
      <body className="antialiased min-h-dvh bg-[#0b141a] text-zinc-100">
        {children}
      </body>
    </html>
  );
}
