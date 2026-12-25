"use client";

import { FamilyLetter, type LetterConfig } from "../components/FamilyLetter";

const config: LetterConfig = {
  name: "Ornella Justiniano Olano",
  shortName: "Ornella",
  greeting: "Ma Ornella,",
  paragraphs: [
    "En esta Navidad 2026 queremos decirte gracias por estar, por cuidar, por el d\u00eda a d\u00eda, por Axel y Kiara, y por querernos como solo t\u00fa sabes. Esta carta es de los tres: Estefi, Danita y la Abuela.",
    "Aunque no todos estemos en el mismo lugar, el cari\u00f1o s\u00ed llega. Desde la casa, desde Espa\u00f1a y desde cada visita: todos pensamos en ti.",
    "Que esta Navidad te regale paz, buena mesa, risas y la certeza de que te queremos mucho. Felices fiestas, ma. \u2764\ufe0f",
  ],
  signatures: [
    { name: "Estefano (Estefi)", color: "text-emerald-800", text: "Ya ma, feliz navidad. Te quiero. Y gracias por todo." },
    { name: "Danita (Solange)", color: "text-rose-700", text: "\u00a1Feliz Navidad ma! Un abrazo enorme desde Espa\u00f1a." },
    { name: "Abuela Susana", color: "text-amber-800", text: "Feliz Navidad, Orne. Cu\u00eddate mucho." },
  ],
  giftHref: "/regalo?from=ornella",
  showChat: true,
  backHref: "/?preview=1",
};

export default function OrnellaPage() {
  return <FamilyLetter config={config} />;
}
