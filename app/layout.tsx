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
      <body className="antialiased min-h-screen bg-[#0b141a] text-zinc-100">
        {children}
      </body>
    </html>
  );
}
