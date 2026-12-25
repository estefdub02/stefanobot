"use client";

import { FamilyLetter, type LetterConfig } from "../components/FamilyLetter";

const config: LetterConfig = {
  name: "Danita (Solange)",
  shortName: "Danita",
  greeting: "Querida Danita,",
  paragraphs: [
    "Aunque est\u00e9s en Espa\u00f1a y nosotros en otro lugar, esta Navidad 2026 te pensamos con mucho cari\u00f1o. Gracias por ser parte de esta familia y por seguir presente aunque el mapa nos separe.",
    "Ma Ornella, Estefi y la Abuela te mandan un abrazo enorme. Alg\u00fan d\u00eda nos juntamos todos de verdad \u2014 y esa foto en Madrid dejar\u00e1 de ser solo un sue\u00f1o.",
    "Feliz Navidad, Danita. Que te llegue paz, salud y la certeza de que te queremos mucho. \u2764\ufe0f",
  ],
  signatures: [
    { name: "Estefano (Estefi)", color: "text-emerald-800", text: "Feliz navidad, Danita. Un abrazo desde ac\u00e1." },
    { name: "Ma Ornella", color: "text-red-800", text: "Mi Danita, feliz Navidad. Te quiero mucho." },
    { name: "Abuela Susana", color: "text-amber-800", text: "Feliz Navidad, hija. Cu\u00eddate mucho por all\u00e1." },
  ],
  giftHref: "/regalo?from=solange",
  showChat: false,
  backHref: "/?preview=1",
};

export default function SolangePage() {
  return <FamilyLetter config={config} />;
}
