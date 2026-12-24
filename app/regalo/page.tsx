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

function useBackHref() {
  const [href, setHref] = useState("/?preview=1");
  const [label, setLabel] = useState("Volver a la carta");
  useEffect(() => {
    if (typeof window === "undefined") return;
    const from = new URLSearchParams(window.location.search).get("from");
    if (from === "solange") {
      setHref("/solange?preview=1");
      setLabel("Volver a la carta de Danita");
    } else if (from === "susana") {
      setHref("/susana?preview=1");
      setLabel("Volver a la carta de la Abuela");
    } else {
      setHref("/?preview=1");
      setLabel("Volver a la carta");
    }
  }, []);
  return { href, label };
}

export default function RegaloPage() {
  const photoSrc = useFamiliaRetiroSrc();
  const { href: backHref, label: backLabel } = useBackHref();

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
            href={backHref}
            className="inline-flex items-center gap-2 text-amber-200/80 hover:text-amber-100 text-sm transition-colors"
          >
            <span className="text-lg">←</span>
            {backLabel}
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
            ✦ Este regalo del corazón ✦
          </h2>

          <p className="mb-4 text-[15px] sm:text-base leading-relaxed">
            Esta fotografía es un regalo del corazón. Aunque hoy estemos
            separados por kilómetros y por el tiempo, aquí estamos los cuatro:
            juntos, abrazados, bajo las luces de Navidad del Parque del Retiro,
            frente al Palacio de Cristal, con el lago reflejando la magia de la
            noche.
          </p>

          <p className="mb-4 text-[15px] sm:text-base leading-relaxed">
            Que esta imagen{" "}
            <span className="italic text-amber-900 font-medium">
              no sea solo una ilusión
            </span>
            . Que sea el primer paso de algo real. Porque algún día —y ese día
            llegará— estaremos todos en España, caminando juntos por esos mismos
            senderos, sintiendo el frío de la noche madrileña y el calor de estar
            en familia.
          </p>

          <p className="mb-4 text-[15px] sm:text-base leading-relaxed">
            Y cuando ese momento llegue, esta foto dejará de ser un sueño…{" "}
            <span className="italic text-amber-900 font-medium">
              y se convertirá en un recuerdo verdadero
            </span>
            .
          </p>

          <p className="text-[15px] sm:text-base leading-relaxed">
            Hasta entonces, que esta imagen nos acompañe, nos una y nos recuerde
            que el amor de familia no conoce fronteras ni distancias.
          </p>
        </article>

        <div
          className="text-center anim-fade-up"
          style={{ animationDelay: "0.75s" }}
        >
          <p className="text-amber-100/85 text-sm italic mb-2">
            Con todo el cariño y con la ilusión de abrazarnos pronto en Madrid
          </p>
          <p className="text-amber-200 font-medium">Su familia ❤️</p>
        </div>

        <div
          className="mt-10 flex justify-center anim-fade-up"
          style={{ animationDelay: "0.9s" }}
        >
          <Link
            href={backHref}
            className="inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-red-950 shadow-lg hover:brightness-110 transition"
            style={{
              background:
                "linear-gradient(90deg, #fcd34d 0%, #fbbf24 50%, #f59e0b 100%)",
            }}
          >
            ← {backLabel}
          </Link>
        </div>
      </div>
    </div>
  );
}
