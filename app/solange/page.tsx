"use client";

import { FamilyLetter, type LetterConfig } from "../components/FamilyLetter";

const config: LetterConfig = {
  name: "Danita (Solange)",
  shortName: "Danita",
  greeting: "Querida Danita,",
  paragraphs: [
    "Aunque est\u00e9s en Espa\u00f1a y nosotros en otro lugar, esta Navidad 2026 te pensamos con mucho cari\u00f1o. Gracias por ser parte de esta familia, por los mensajes, por las risas a la distancia y por seguir presente aunque el mapa nos separe.",
    "Queremos que sepas que el hogar sigue aqu\u00ed, que ma Ornella, Estefi, la abuela Susana y hasta Axel y Kiara te mandan un abrazo enorme. Alg\u00fan d\u00eda nos juntamos todos de verdad \u2014 y esa foto en Madrid dejar\u00e1 de ser solo un sue\u00f1o.",
    "Feliz Navidad, Danita. Que te llegue paz, salud y la certeza de que te queremos mucho. \u2764\ufe0f",
  ],
  signatures: [
    { name: "Estefano (Estefi)", color: "text-emerald-800", text: "Feliz navidad, Danita. Un abrazo desde ac\u00e1." },
    { name: "Ma Ornella", color: "text-red-800", text: "Mi Danita, feliz Navidad. Te quiero mucho." },
    { name: "Abuela Susana", color: "text-amber-800", text: "Feliz Navidad, hija. Cu\u00eddate mucho por all\u00e1." },
    { name: "Axel", color: "text-blue-800", text: "Guau Danita \ud83d\udc95 Feliz Navidad. \u00bfCu\u00e1ndo vuelves al parque?" },
    { name: "Kiara", color: "text-pink-700", text: "Feliz Navidad\u2026 \u00bfme mandas un rasquito virtual?" },
  ],
  fromParam: "solange",
  giftHref: "/regalo?from=solange",
};

export default function SolangePage() {
  return <FamilyLetter config={config} />;
}
