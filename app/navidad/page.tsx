"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

/** Navidad 2026 a las 00:00 hora de Lima */
const NAVIDAD_MS = Date.UTC(2026, 11, 25, 5, 0, 0); // 00:00 Perú (UTC-5)

function useCountdown(targetMs: number) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const remaining = Math.max(0, targetMs - now);
  const opened = remaining <= 0;

  const parts = useMemo(() => {
    const totalSec = Math.floor(remaining / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    return { days, hours, mins, secs };
  }, [remaining]);

  return { opened, ...parts };
}

function Snow() {
  const flakes = useMemo(
    () =>
      Array.from({ length: 40 }, (_, i) => ({
        id: i,
        left: `${(i * 17) % 100}%`,
        delay: `${(i * 0.37) % 8}s`,
        duration: `${6 + (i % 5)}s`,
        size: `${4 + (i % 6)}px`,
        opacity: 0.3 + (i % 5) * 0.1,
      })),
    []
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {flakes.map((f) => (
        <span
          key={f.id}
          className="absolute top-[-10px] rounded-full bg-white animate-fall"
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
      <style jsx>{`
        @keyframes fall {
          0% {
            transform: translateY(-10px) rotate(0deg);
          }
          100% {
            transform: translateY(110vh) rotate(360deg);
          }
        }
        .animate-fall {
          animation-name: fall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
      `}</style>
    </div>
  );
}

function Seal({ onOpen, canOpen }: { onOpen: () => void; canOpen: boolean }) {
  return (
    <div className="relative z-10 flex flex-col items-center px-4 text-center">
      <div className="mb-6 text-5xl">💌</div>
      <h1 className="text-2xl sm:text-3xl font-semibold text-amber-50 mb-2">
        Carta de Navidad 2026
      </h1>
      <p className="text-amber-100/80 text-sm sm:text-base max-w-sm mb-8">
        Una carta de cariño para ma.
        <br />
        Se abre el <span className="text-amber-200 font-medium">25 de diciembre</span>.
      </p>

      <div
        className={`relative w-64 h-40 sm:w-72 sm:h-44 rounded-lg shadow-2xl transition-transform ${
          canOpen ? "cursor-pointer hover:scale-[1.02]" : ""
        }`}
        onClick={() => canOpen && onOpen()}
        style={{
          background: "linear-gradient(145deg, #7f1d1d 0%, #991b1b 40%, #450a0a 100%)",
          border: "2px solid #fbbf24",
        }}
      >
        {/* flap */}
        <div
          className="absolute inset-x-0 top-0 h-1/2 origin-top"
          style={{
            background: "linear-gradient(180deg, #991b1b 0%, #7f1d1d 100%)",
            clipPath: "polygon(0 0, 100% 0, 50% 100%)",
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-14 h-14 rounded-full bg-amber-400/90 flex items-center justify-center shadow-lg border-2 border-amber-200">
            <span className="text-2xl">🎄</span>
          </div>
        </div>
        <p className="absolute bottom-3 inset-x-0 text-center text-amber-100/90 text-xs tracking-wide">
          Para ma · Con cariño
        </p>
      </div>

      {!canOpen && (
        <p className="mt-6 text-amber-100/70 text-sm">
          Aún no es Navidad… la carta está sellada.
        </p>
      )}
      {canOpen && (
        <button
          onClick={onOpen}
          className="mt-6 px-6 py-2.5 rounded-full bg-amber-400 text-red-950 font-medium text-sm hover:bg-amber-300 transition-colors shadow-lg"
        >
          Abrir carta ✨
        </button>
      )}
    </div>
  );
}

function Countdown({ days, hours, mins, secs }: { days: number; hours: number; mins: number; secs: number }) {
  const cell = (v: number, label: string) => (
    <div className="flex flex-col items-center min-w-[3.5rem]">
      <span className="text-2xl sm:text-3xl font-semibold text-amber-50 tabular-nums">
        {String(v).padStart(2, "0")}
      </span>
      <span className="text-[10px] uppercase tracking-wider text-amber-200/60">{label}</span>
    </div>
  );

  return (
    <div className="mt-8 flex items-center gap-2 sm:gap-3 text-amber-100/90">
      {cell(days, "días")}
      <span className="text-amber-400/50 text-xl">:</span>
      {cell(hours, "hrs")}
      <span className="text-amber-400/50 text-xl">:</span>
      {cell(mins, "min")}
      <span className="text-amber-400/50 text-xl">:</span>
      {cell(secs, "seg")}
    </div>
  );
}

function OpenedLetter() {
  return (
    <div className="relative z-10 w-full max-w-lg mx-auto px-4 pb-12">
      <div className="text-center mb-6">
        <div className="text-4xl mb-2">🎄</div>
        <h1 className="text-2xl sm:text-3xl font-semibold text-amber-50">
          Feliz Navidad 2026
        </h1>
        <p className="text-amber-200/80 text-sm mt-1">Para ma, con todo el cariño</p>
      </div>

      <article
        className="rounded-2xl p-6 sm:p-8 shadow-2xl text-stone-800 leading-relaxed"
        style={{
          background:
            "linear-gradient(180deg, #fffbeb 0%, #fef3c7 50%, #fde68a 100%)",
          border: "1px solid #f59e0b",
        }}
      >
        <p className="text-base sm:text-[17px] mb-4">Ma,</p>

        <p className="mb-4">
          En esta Navidad 2026 queremos decirte gracias por estar, por cuidar,
          por el lonche, por los perritos, por aguantar el calor y los días
          corridos… y por querernos como solo tú sabes.
        </p>

        <p className="mb-4">
          Aunque no todos estemos en el mismo lugar, el cariño sí. Estefi en la
          casa, Danita desde España, la abuela cuando viene de visita, y Axel y
          Kiara pidiendo paseo o caricias: todos pensamos en ti.
        </p>

        <p className="mb-6">
          Que esta Navidad te traiga paz, rico para comer, risas en la mesa y la
          certeza de que te queremos mucho. Felices fiestas, ma. ❤️
        </p>

        <div className="space-y-3 text-sm sm:text-[15px] border-t border-amber-300/60 pt-4">
          <p>
            <span className="font-semibold text-emerald-800">Estefi</span>
            <span className="text-stone-600"> — Ya ma, feliz navidad. Te quiero.</span>
          </p>
          <p>
            <span className="font-semibold text-rose-700">Danita</span>
            <span className="text-stone-600">
              {" "}— ¡Feliz Navidad ma! Un abrazo enorme desde aquí.
            </span>
          </p>
          <p>
            <span className="font-semibold text-amber-800">Abuela</span>
            <span className="text-stone-600"> — Feliz Navidad, Orne. Cuídate.</span>
          </p>
          <p>
            <span className="font-semibold text-blue-800">Axel</span>
            <span className="text-stone-600"> — Guau ma 💕 ¿después del pavo hay paseo?</span>
          </p>
          <p>
            <span className="font-semibold text-pink-700">Kiara</span>
            <span className="text-stone-600"> — Feliz Navidad ma… ¿me rascan?</span>
          </p>
        </div>

        <p className="mt-6 text-center text-stone-500 text-xs">Navidad 2026 · Familia Urbina Justiniano</p>
      </article>

      <div className="text-center mt-8">
        <Link
          href="/"
          className="text-amber-200/80 text-sm hover:text-amber-100 underline underline-offset-2"
        >
          Volver al chat
        </Link>
      </div>
    </div>
  );
}

export default function NavidadPage() {
  const { opened, days, hours, mins, secs } = useCountdown(NAVIDAD_MS);
  const [revealed, setRevealed] = useState(false);
  const [preview, setPreview] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("preview") === "1") setPreview(true);
  }, []);

  const canOpen = opened || preview;
  const showLetter = canOpen && (revealed || opened);

  // Si ya es Navidad, mostrar abierta directo
  useEffect(() => {
    if (opened) setRevealed(true);
  }, [opened]);

  return (
    <div className="relative min-h-screen w-full overflow-y-auto overflow-x-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at top, #7f1d1d 0%, #450a0a 45%, #1c1917 100%)",
        }}
      />
      <Snow />

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen py-10">
        {showLetter ? (
          <OpenedLetter />
        ) : (
          <>
            <Seal onOpen={() => setRevealed(true)} canOpen={canOpen} />
            {!opened && <Countdown days={days} hours={hours} mins={mins} secs={secs} />}
            {preview && !opened && (
              <p className="mt-4 text-amber-200/50 text-xs">Modo vista previa</p>
            )}
            <Link
              href="/"
              className="mt-10 text-amber-200/50 text-sm hover:text-amber-100/80"
            >
              ← Volver al chat
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
