import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "StefanoBot",
  description: "Chat familiar y carta de Navidad",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full">
      <body className="antialiased h-full min-h-dvh bg-[#0b141a] text-zinc-100 overflow-hidden">
        {children}
      </body>
    </html>
  );
}
