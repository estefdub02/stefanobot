import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "StefanoBot · Navidad en familia 2026",
  description: "Una experiencia navideña familiar con cartas, recuerdos y conversaciones.",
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
