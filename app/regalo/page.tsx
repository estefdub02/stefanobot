"use client";

import { useMemo, useEffect, useState } from "react";
import Link from "next/link";
import { useFamiliaRetiroSrc } from "./useFamiliaRetiroSrc";

function Snow() {
  const flakes = useMemo(
    () =>
      Array.from({ length: 40 }, (_, i) => ({
        id: i,
        left: `${(i * 17 + 5) % 100}%`,
        delay: `${(i * 0.37) % 8}s`,
        duration: `${8 + (i % 7)}s`,
        size: `${3 + (i % 5)}px`,
        opacity: 0.3 + (i % 5) * 0.12,
      })),
    []
  );
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      {flakes.map((f) => (
        <span
          key={f.id}
          className="snowflake"
          style={{
            left: f.left,
            width: f.size,
            height: f.size,
            opacity: f.opacity,
            animationDelay: f.delay,
            animationDuration: f.duration,
          }}
        />
      ))}
    </div>
  );
}

type From = "ornella" | "solange" | "susana" | null;

const MESSAGES: Record<
  NonNullable<From>,
  { title: string; paragraphs: string[]; closing: string }
> = {
  ornella: {
    title: "Para ti, ma Ornella",
    paragraphs: [
      "Esta fotograf\u00eda es un regalo del coraz\u00f3n. Aunque hoy estemos separados por kil\u00f3metros, aqu\u00ed estamos los cuatro: juntos, bajo las luces de Navidad del Parque del Retiro.",
      "Que esta imagen no sea solo una ilusi\u00f3n. Que sea el primer paso de algo real: alg\u00fan d\u00eda estaremos todos en Espa\u00f1a, caminando juntos por esos mismos senderos.",
      "Hasta entonces, que esta imagen te acompa\u00f1e y te recuerde que el amor de familia no conoce fronteras.",
    ],
    closing: "Con todo el cari\u00f1o de tus hijos y de la abuela",
  },
  solange: {
    title: "Para ti, Danita",
    paragraphs: [
      "Desde Per\u00fa te enviamos esta imagen: todos juntos en Madrid, de noche, con luces de Navidad. Aunque t\u00fa ya est\u00e9s cerca de esos caminos, queremos que sientas que la familia camina contigo.",
      "Que esta foto te recuerde que el hogar no es solo un lugar: eres parte de nosotros, y nosotros de ti. Pronto dejar\u00e1 de ser un sue\u00f1o y ser\u00e1 un recuerdo verdadero.",
      "Feliz Navidad desde la distancia. Te queremos mucho.",
    ],
    closing: "Con cari\u00f1o de ma Ornella, Estefi y la Abuela",
  },
  susana: {
    title: "Para ti, Abuela Susana",
    paragraphs: [
      "Esta imagen es un abrazo visual: la familia reunida en el Parque del Retiro, bajo las luces de Navidad, como un deseo de estar juntos de verdad.",
      "Gracias por ser el hilo que une a todos. Que esta foto te acompa\u00f1e en estas fiestas y te recuerde cu\u00e1nto te queremos.",
      "Que Dios te cuide, abuela. Feliz Navidad.",
    ],
    closing: "Con cari\u00f1o de Ornella, Estefi y Danita",
  },
};

function useFrom(): From {
  const [from, setFrom] = useState<From>(null);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const f = new URLSearchParams(window.location.search).get("from");
    if (f === "ornella" || f === "solange" || f === "susana") setFrom(f);
  }, []);
  return from;
}

function useBack(from: From) {
  if (from === "solange")
    return { href: "/solange?preview=1", label: "Volver a la carta de Danita" };
  if (from === "susana")
    return { href: "/susana?preview=1", label: "Volver a la carta de la Abuela" };
  if (from === "ornella")
    return { href: "/ornella?preview=1", label: "Volver a la carta de Ornella" };
  return { href: "/?preview=1", label: "Volver a los regalos" };
}

export default function RegaloPage() {
  const photoSrc = useFamiliaRetiroSrc();
  const from = useFrom();
  const back = useBack(from);
  const msg = from ? MESSAGES[from] : MESSAGES.ornella;

  return (
    <div className="relative min-h-dvh w-full overflow-y-auto overflow-x-hidden">
      <div
        className="fixed inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, #1a2744 0%, #0f1a2e 40%, #1c1410 100%)",
        }}
      />
      <div
        className="fixed inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 25% 30%, rgba(251,191,36,0.12) 0%, transparent 40%), radial-gradient(circle at 75% 20%, rgba(220,38,38,0.1) 0%, transparent 35%)",
        }}
      />
      <Snow />

      <div className="relative z-10 max-w-2xl mx-auto px-4 py-10 sm:py-14">
        <div className="mb-6 anim-fade-up" style={{ animationDelay: "0.05s" }}>
          <Link
            href={back.href}
            className="inline-flex items-center gap-2 text-amber-200/80 hover:text-amber-100 text-sm transition-colors"
          >
            <span className="text-lg">←</span>
            {back.label}
          </Link>
        </div>

        <header
          className="text-center mb-6 anim-fade-up"
          style={{ animationDelay: "0.15s" }}
        >
          <p className="text-amber-200/70 text-sm mb-1">✦ Regalo especial ✦</p>
          <h1 className="text-2xl sm:text-3xl font-semibold text-amber-50 tracking-tight">
            Todos juntos en Madrid
          </h1>
          <p className="text-amber-100/70 text-sm mt-2">
            Parque del Retiro · Noche de luces y promesas
          </p>
        </header>

        <div
          className="relative mb-8 anim-scale-in"
          style={{ animationDelay: "0.35s" }}
        >
          <div
            className="rounded-xl overflow-hidden shadow-2xl bg-black/30 min-h-[200px] flex items-center justify-center"
            style={{
              border: "2px solid rgba(251, 191, 36, 0.45)",
              boxShadow:
                "0 0 40px rgba(251, 191, 36, 0.15), 0 20px 50px rgba(0,0,0,0.45)",
            }}
          >
            {photoSrc ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={photoSrc}
                alt="La familia juntos en el Parque del Retiro de Madrid, de noche, con luces de Navidad"
                width={1024}
                height={768}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="w-full h-auto block"
              />
            ) : (
              <p className="text-amber-100/60 text-sm py-16">Cargando foto…</p>
            )}
          </div>
        </div>

        <article
          className="rounded-2xl p-5 sm:p-7 mb-8 anim-fade-up"
          style={{
            animationDelay: "0.55s",
            background:
              "linear-gradient(165deg, rgba(255,251,235,0.95) 0%, rgba(254,243,199,0.92) 50%, rgba(253,230,138,0.9) 100%)",
            border: "1.5px solid rgba(245, 158, 11, 0.55)",
            color: "#292524",
          }}
        >
          <h2 className="text-center text-lg sm:text-xl font-semibold text-red-900 mb-4">
            ✦ {msg.title} ✦
          </h2>
          {msg.paragraphs.map((p, i) => (
            <p key={i} className="mb-4 text-[15px] sm:text-base leading-relaxed">
              {p}
            </p>
          ))}
          <p className="text-center text-amber-900/80 text-sm italic mt-2">
            {msg.closing}
          </p>
        </article>

        <div
          className="mt-8 flex justify-center anim-fade-up"
          style={{ animationDelay: "0.9s" }}
        >
          <Link
            href={back.href}
            className="inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-red-950 shadow-lg hover:brightness-110 transition"
            style={{
              background:
                "linear-gradient(90deg, #fcd34d 0%, #fbbf24 50%, #f59e0b 100%)",
            }}
          >
            ← {back.label}
          </Link>
        </div>
      </div>
    </div>
  );
}
