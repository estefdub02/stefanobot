"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

const NAVIDAD_MS = Date.UTC(2026, 11, 25, 5, 0, 0);
type Phase = "sealed" | "opening" | "open";

export type LetterConfig = {
  name: string;
  shortName: string;
  greeting: string;
  paragraphs: string[];
  signatures: { name: string; color: string; text: string }[];
  giftHref: string;
  showChat?: boolean;
  backHref?: string;
};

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
    return {
      days: Math.floor(totalSec / 86400),
      hours: Math.floor((totalSec % 86400) / 3600),
      mins: Math.floor((totalSec % 3600) / 60),
      secs: totalSec % 60,
    };
  }, [remaining]);
  return { opened, ...parts };
}

function Snow() {
  const flakes = useMemo(
    () =>
      Array.from({ length: 40 }, (_, i) => ({
        id: i,
        left: `${(i * 19 + 7) % 100}%`,
        delay: `${(i * 0.41) % 9}s`,
        duration: `${7 + (i % 6)}s`,
        size: `${3 + (i % 5)}px`,
        opacity: 0.25 + (i % 6) * 0.1,
      })),
    []
  );
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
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

function Stars() {
  const stars = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        id: i,
        left: `${(i * 37 + 11) % 100}%`,
        top: `${(i * 23 + 5) % 55}%`,
        delay: `${(i * 0.3) % 2.5}s`,
        size: i % 3 === 0 ? 3 : 2,
      })),
    []
  );
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {stars.map((s) => (
        <span
          key={s.id}
          className="absolute rounded-full bg-amber-100 star-twinkle"
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            animationDelay: s.delay,
          }}
        />
      ))}
    </div>
  );
}

function Confetti() {
  const pieces = useMemo(() => {
    const colors = ["#fbbf24", "#ef4444", "#22c55e", "#f472b6", "#60a5fa", "#fef3c7"];
    return Array.from({ length: 28 }, (_, i) => ({
      id: i,
      left: `${8 + (i * 2.5) % 84}%`,
      delay: `${(i % 12) * 0.05}s`,
      duration: `${2.2 + (i % 5) * 0.35}s`,
      color: colors[i % colors.length],
      rotate: (i * 47) % 360,
      width: 6 + (i % 4),
      height: 8 + (i % 5),
    }));
  }, []);
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {pieces.map((p) => (
        <span
          key={p.id}
          className="confetti-piece"
          style={{
            left: p.left,
            width: p.width,
            height: p.height,
            backgroundColor: p.color,
            animationDelay: p.delay,
            animationDuration: p.duration,
            transform: `rotate(${p.rotate}deg)`,
          }}
        />
      ))}
    </div>
  );
}

export function FamilyLetter({ config }: { config: LetterConfig }) {
  const { opened, days, hours, mins, secs } = useCountdown(NAVIDAD_MS);
  const [phase, setPhase] = useState<Phase>("sealed");
  const [preview, setPreview] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (new URLSearchParams(window.location.search).get("preview") === "1") {
      setPreview(true);
    }
  }, []);

  const canOpen = opened || preview;

  useEffect(() => {
    if (opened && phase === "sealed") {
      setPhase("opening");
      const t = setTimeout(() => {
        setPhase("open");
        setShowConfetti(true);
      }, 1100);
      return () => clearTimeout(t);
    }
  }, [opened, phase]);

  const handleOpen = () => {
    if (!canOpen || phase !== "sealed") return;
    setPhase("opening");
    setTimeout(() => {
      setPhase("open");
      setShowConfetti(true);
    }, 1100);
  };

  useEffect(() => {
    if (!showConfetti) return;
    const t = setTimeout(() => setShowConfetti(false), 3500);
    return () => clearTimeout(t);
  }, [showConfetti]);

  const cell = (v: number, label: string) => (
    <div className="flex flex-col items-center rounded-xl bg-black/25 border border-amber-500/20 px-3 py-2 min-w-[3.75rem] backdrop-blur-sm">
      <span className="text-2xl sm:text-3xl font-semibold text-amber-50 tabular-nums leading-none">
        {String(v).padStart(2, "0")}
      </span>
      <span className="text-[10px] uppercase tracking-wider text-amber-200/55 mt-1">
        {label}
      </span>
    </div>
  );

  const backHref = config.backHref || "/?preview=1";

  return (
    <div className="relative min-h-dvh w-full overflow-y-auto overflow-x-hidden">
      <div
        className="fixed inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, #991b1b 0%, #7f1d1d 25%, #450a0a 55%, #1c1917 100%)",
        }}
      />
      <div
        className="fixed inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 80%, rgba(251,191,36,0.15) 0%, transparent 40%), radial-gradient(circle at 80% 20%, rgba(220,38,38,0.2) 0%, transparent 35%)",
        }}
      />
      <div className="fixed inset-0 pointer-events-none">
        <Stars />
        <Snow />
      </div>
      {showConfetti && <Confetti />}

      <div className="relative z-10 flex flex-col items-center justify-center min-h-dvh py-12">
        {phase === "open" ? (
          <div className="relative z-10 w-full max-w-lg mx-auto px-4 pb-16">
            <div className="mb-4 anim-fade-up" style={{ animationDelay: "0.02s" }}>
              <Link
                href={backHref}
                className="inline-flex items-center gap-2 text-amber-200/80 hover:text-amber-100 text-sm transition-colors"
              >
                <span className="text-lg">←</span>
                Volver a los regalos
              </Link>
            </div>

            <div className="text-center mb-6 anim-fade-up" style={{ animationDelay: "0.05s" }}>
              <div className="text-4xl mb-2">🎄🎁🎄</div>
              <h1 className="text-2xl sm:text-3xl font-semibold text-amber-50">
                Feliz Navidad 2026
              </h1>
              <p className="text-amber-100/90 text-sm mt-2">
                Para <span className="font-medium text-amber-50">{config.name}</span>
              </p>
              <p className="text-amber-200/60 text-xs mt-1">
                De parte de los dem\u00e1s · Con todo el cari\u00f1o
              </p>
            </div>

            <article
              className="rounded-2xl p-6 sm:p-8 shadow-2xl text-stone-800 leading-relaxed relative overflow-hidden anim-scale-in"
              style={{
                background:
                  "linear-gradient(165deg, #fffbeb 0%, #fef3c7 40%, #fde68a 100%)",
                border: "2px solid #f59e0b",
                animationDelay: "0.25s",
              }}
            >
              <div className="absolute top-3 right-4 text-xl opacity-40">❄️</div>
              <div className="absolute top-3 left-4 text-xl opacity-40">❄️</div>

              <p
                className="text-base sm:text-[17px] mb-4 font-medium anim-fade-up"
                style={{ animationDelay: "0.4s" }}
              >
                {config.greeting}
              </p>

              {config.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className="mb-4 anim-fade-up"
                  style={{ animationDelay: `${0.55 + i * 0.15}s` }}
                >
                  {p}
                </p>
              ))}

              <div
                className="space-y-3 text-sm sm:text-[15px] border-t border-amber-400/50 pt-4 anim-fade-up"
                style={{ animationDelay: "1s" }}
              >
                {config.signatures.map((s) => (
                  <p key={s.name}>
                    <span className={`font-semibold ${s.color}`}>{s.name}</span>
                    <span className="text-stone-600"> — {s.text}</span>
                  </p>
                ))}
              </div>

              <p
                className="mt-6 text-center text-stone-500 text-xs anim-fade-up"
                style={{ animationDelay: "1.15s" }}
              >
                Navidad 2026 · Para {config.name}
                <br />
                Con cari\u00f1o de la familia
              </p>
            </article>

            <div
              className="mt-6 rounded-2xl border-2 border-amber-400/50 bg-gradient-to-br from-red-950/90 to-stone-900/90 p-5 sm:p-6 text-center shadow-2xl envelope-glow anim-gift-pop"
              style={{ animationDelay: "1.3s" }}
            >
              <p className="text-amber-100/90 text-sm mb-1">🎁 Regalo extra</p>
              <h2 className="text-lg sm:text-xl font-semibold text-amber-50 mb-2">
                Todos juntos en Madrid
              </h2>
              <p className="text-amber-200/70 text-xs sm:text-sm mb-5 max-w-sm mx-auto">
                Una foto especial de la familia en el Parque del Retiro, con un
                mensaje pensado para ti.
              </p>
              <Link
                href={config.giftHref}
                className="inline-flex items-center justify-center gap-2 rounded-full btn-shimmer px-8 py-3.5 text-red-950 font-semibold text-sm sm:text-base shadow-lg hover:brightness-110 transition"
              >
                Ver la foto ✨
              </Link>
            </div>

            {config.showChat && (
              <div
                className="mt-5 rounded-2xl border-2 border-emerald-400/40 bg-gradient-to-br from-emerald-950/90 to-stone-900/90 p-5 sm:p-6 text-center shadow-2xl anim-gift-pop"
                style={{ animationDelay: "1.5s" }}
              >
                <p className="text-emerald-100/90 text-sm mb-1">💬 Regalo especial</p>
                <h2 className="text-lg sm:text-xl font-semibold text-emerald-50 mb-2">
                  Un chat con la familia
                </h2>
                <p className="text-emerald-200/70 text-xs sm:text-sm mb-5 max-w-sm mx-auto">
                  Puedes hablar con Estefi, Danita, la Abuela, Axel y Kiara. Un
                  espacio hecho para ti, ma.
                </p>
                <Link
                  href="/chat"
                  className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-emerald-950 font-semibold text-sm sm:text-base shadow-lg hover:brightness-110 transition"
                  style={{
                    background:
                      "linear-gradient(90deg, #6ee7b7 0%, #34d399 50%, #10b981 100%)",
                  }}
                >
                  Entrar al chat 💬
                </Link>
              </div>
            )}
          </div>
        ) : (
          <>
            <div
              className={`relative z-10 flex flex-col items-center px-4 text-center ${\n                phase === "opening" ? "envelope-opening" : ""
              }`}
            >
              <div className="mb-3 flex items-center gap-2 text-amber-200/90">
                <span className="text-3xl">🎄</span>
                <span className="text-3xl">✨</span>
                <span className="text-3xl">🎄</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-semibold text-amber-50 mb-1 tracking-tight">
                Carta de Navidad 2026
              </h1>
              <p className="text-amber-100/85 text-sm sm:text-base max-w-md mb-1">
                Para <span className="text-amber-50 font-medium">{config.name}</span>
              </p>
              <p className="text-amber-200/65 text-xs sm:text-sm max-w-sm mb-8">
                De parte de los dem\u00e1s
              </p>
              <div
                className={`relative w-72 h-44 sm:w-80 sm:h-48 rounded-xl envelope-glow transition-transform ${\n                  canOpen && phase === "sealed" ? "cursor-pointer hover:scale-[1.03]" : ""
                }`}
                onClick={() => canOpen && phase === "sealed" && handleOpen()}
                style={{
                  background:
                    "linear-gradient(155deg, #9b1c1c 0%, #7f1d1d 35%, #450a0a 100%)",
                  border: "2px solid #fbbf24",
                  perspective: "800px",
                }}
              >
                <div
                  className={`absolute inset-x-0 top-0 h-[52%] origin-top ${\n                    phase === "opening" ? "envelope-flap-open" : ""
                  }`}
                  style={{
                    background: "linear-gradient(180deg, #b91c1c 0%, #7f1d1d 100%)",
                    clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center pt-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-300 to-amber-500 flex items-center justify-center shadow-xl border-2 border-amber-100">
                    <span className="text-3xl">🎄</span>
                  </div>
                </div>
                <div className="absolute bottom-3 inset-x-0 text-center">
                  <p className="text-amber-50 text-xs font-medium tracking-wide">
                    Para {config.shortName}
                  </p>
                  <p className="text-amber-200/70 text-[10px]">
                    Con cari\u00f1o · Navidad 2026
                  </p>
                </div>
              </div>
              {!canOpen && (
                <p className="mt-7 text-amber-100/70 text-sm max-w-xs">
                  La carta est\u00e1 sellada hasta Navidad.
                  <br />
                  <span className="text-amber-200/50 text-xs">
                    25 de diciembre de 2026 · 00:00 (Per\u00fa)
                  </span>
                </p>
              )}
              {canOpen && phase === "sealed" && (
                <button
                  onClick={handleOpen}
                  className="mt-7 px-8 py-3 rounded-full bg-gradient-to-r from-amber-300 to-amber-400 text-red-950 font-semibold text-sm hover:from-amber-200 hover:to-amber-300 transition-colors shadow-lg shadow-amber-900/40"
                >
                  Abrir carta ✨
                </button>
              )}
            </div>
            {!opened && phase === "sealed" && (
              <div className="mt-8 flex items-center gap-2 sm:gap-3">
                {cell(days, "d\u00edas")}
                <span className="text-amber-400/40 text-xl font-light">:</span>
                {cell(hours, "hrs")}
                <span className="text-amber-400/40 text-xl font-light">:</span>
                {cell(mins, "min")}
                <span className="text-amber-400/40 text-xl font-light">:</span>
                {cell(secs, "seg")}
              </div>
            )}
            {preview && !opened && phase === "sealed" && (
              <p className="mt-4 text-amber-200/45 text-xs">Modo vista previa</p>
            )}
          </>
        )}
      </div>
    </div>
  );
}
