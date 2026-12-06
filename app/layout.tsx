import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "StefanoBot",
  description: "Chatbot que actúa como Stefano Urbina Justiniano",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased min-h-screen bg-zinc-950 text-zinc-100">
        {children}
      </body>
    </html>
  );
}
