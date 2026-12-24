"use client";

import { FamilyLetter, type LetterConfig } from "../components/FamilyLetter";

const config: LetterConfig = {
  name: "Abuela Susana",
  shortName: "la Abuela",
  greeting: "Querida Abuela Susana,",
  paragraphs: [
    "Esta Navidad 2026 queremos abrazarte con estas palabras. Gracias por tanto cari\u00f1o, por las visitas, por los consejos y por ser el coraz\u00f3n que une a esta familia. Te queremos mucho, abuela.",
    "Desde la casa, desde Espa\u00f1a y desde cada rinc\u00f3n donde estamos, te mandamos un abrazo enorme. Que esta Navidad te regale paz, salud y la alegr\u00eda de saber que tu familia te tiene presente siempre.",
    "Feliz Navidad, abuela. Que Dios te cuide y que pronto podamos reunirnos todos juntos. Te queremos. \u2764\ufe0f",
  ],
  signatures: [
    { name: "Estefano (Estefi)", color: "text-emerald-800", text: "Feliz navidad, abuela. Te quiero mucho." },
    { name: "Ma Ornella", color: "text-red-800", text: "Mam\u00e1, feliz Navidad. Gracias por todo." },
    { name: "Danita (Solange)", color: "text-rose-700", text: "\u00a1Feliz Navidad abuela! Un abrazo desde Espa\u00f1a." },
    { name: "Axel", color: "text-blue-800", text: "Guau abuela \ud83d\udc95 Feliz Navidad." },
    { name: "Kiara", color: "text-pink-700", text: "Feliz Navidad abuela\u2026 \u00bfme rascan?" },
  ],
  fromParam: "susana",
  giftHref: "/regalo?from=susana",
};

export default function SusanaPage() {
  return <FamilyLetter config={config} />;
}
