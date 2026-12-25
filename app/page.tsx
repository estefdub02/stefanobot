"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

const NAVIDAD_MS = Date.UTC(2026, 11, 25, 5, 0, 0);

type Phase = "sealed" | "opening" | "gifts";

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
      Array.from({ length: 48 }, (_, i) => ({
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
      Array.from({ length: 18 }, (_, i) => ({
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
    return Array.from({ length: 36 }, (_, i) => ({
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

function Seal({
  onOpen,
  canOpen,
  opening,
}: {
  onOpen: () => void;
  canOpen: boolean;
  opening: boolean;
}) {
  return (
    <div
      className={`relative z-10 flex flex-col items-center px-4 text-center ${
        opening ? "envelope-opening" : ""
      }`}
    >
      <div className="mb-3 flex items-center gap-2 text-amber-200/90">
        <span className="text-3xl">🎄</span>
        <span className="text-3xl">✨</span>
        <span className="text-3xl">🎄</span>
      </div>
      <h1 className="text-2xl sm:text-3xl font-semibold text-amber-50 mb-1 tracking-tight">
        Navidad 2026
      </h1>
      <p className="text-amber-100/85 text-sm sm:text-base max-w-md mb-1">
        Tres regalos especiales para la familia
      </p>
      <p className="text-amber-200/65 text-xs sm:text-sm max-w-sm mb-8">
        De parte de todos · Con mucho cariño
      </p>
      <div
        className={`relative w-72 h-44 sm:w-80 sm:h-48 rounded-xl envelope-glow transition-transform ${
          canOpen && !opening ? "cursor-pointer hover:scale-[1.03]" : ""
        }`}
        onClick={() => canOpen && !opening && onOpen()}
        style={{
          background:
            "linear-gradient(155deg, #9b1c1c 0%, #7f1d1d 35%, #450a0a 100%)",
          border: "2px solid #fbbf24",
          perspective: "800px",
        }}
      >
        <div
          className={`absolute inset-x-0 top-0 h-[52%] origin-top ${
            opening ? "envelope-flap-open" : ""
          }`}
          style={{
            background: "linear-gradient(180deg, #b91c1c 0%, #7f1d1d 100%)",
            clipPath: "polygon(0 0, 100% 0, 50% 100%)",
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center pt-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-300 to-amber-500 flex items-center justify-center shadow-xl border-2 border-amber-100">
            <span className="text-3xl">🎁</span>
          </div>
        </div>
        <div className="absolute bottom-3 inset-x-0 text-center">
          <p className="text-amber-50 text-xs font-medium tracking-wide">
            Para la familia
          </p>
          <p className="text-amber-200/70 text-[10px]">Con cariño · Navidad 2026</p>
        </div>
      </div>
      {!canOpen && (
        <p className="mt-7 text-amber-100/70 text-sm max-w-xs">
          Los regalos se abren en Navidad.
          <br />
          <span className="text-amber-200/50 text-xs">
            25 de diciembre de 2026 · 00:00 (Perú)
          </span>
        </p>
      )}
      {canOpen && !opening && (
        <button
          onClick={onOpen}
          className="mt-7 px-8 py-3 rounded-full bg-gradient-to-r from-amber-300 to-amber-400 text-red-950 font-semibold text-sm hover:from-amber-200 hover:to-amber-300 transition-colors shadow-lg shadow-amber-900/40"
        >
          Abrir regalos ✨
        </button>
      )}
    </div>
  );
}

function Countdown({
  days,
  hours,
  mins,
  secs,
}: {
  days: number;
  hours: number;
  mins: number;
  secs: number;
}) {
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
  return (
    <div className="mt-8 flex items-center gap-2 sm:gap-3">
      {cell(days, "días")}
      <span className="text-amber-400/40 text-xl font-light">:</span>
      {cell(hours, "hrs")}
      <span className="text-amber-400/40 text-xl font-light">:</span>
      {cell(mins, "min")}
      <span className="text-amber-400/40 text-xl font-light">:</span>
      {cell(secs, "seg")}
    </div>
  );
}

function GiftBox({
  href,
  name,
  subtitle,
  emoji,
  featured,
  delay,
}: {
  href: string;
  name: string;
  subtitle: string;
  emoji: string;
  featured?: boolean;
  delay: string;
}) {
  return (
    <Link
      href={href}
      className={`group relative flex flex-col items-center rounded-2xl border-2 text-center transition-all duration-300 hover:scale-[1.04] hover:brightness-110 anim-gift-pop ${
        featured
          ? "border-amber-300 bg-gradient-to-b from-amber-400/20 to-red-950/80 px-5 py-6 sm:px-7 sm:py-8 shadow-2xl envelope-glow z-10"
          : "border-amber-500/40 bg-gradient-to-b from-red-900/50 to-stone-950/80 px-4 py-5 sm:px-5 sm:py-6 shadow-xl"
      }`}
      style={{ animationDelay: delay }}
    >
      <span className={`mb-2 ${featured ? "text-5xl sm:text-6xl" : "text-4xl sm:text-5xl"}`}>
        {emoji}
      </span>
      <p
        className={`font-semibold text-amber-50 ${
          featured ? "text-base sm:text-lg" : "text-sm sm:text-base"
        }`}
      >
        {name}
      </p>
      <p className="text-amber-200/70 text-[11px] sm:text-xs mt-1 max-w-[9rem]">
        {subtitle}
      </p>
      <span
        className={`mt-3 inline-flex items-center rounded-full px-3 py-1 text-[11px] font-medium ${
          featured
            ? "bg-amber-300 text-red-950"
            : "bg-amber-500/20 text-amber-100 border border-amber-400/30"
        }`}
      >
        Abrir regalo →
      </span>
    </Link>
  );
}

function ThreeGifts() {
  return (
    <div className="relative z-10 w-full max-w-3xl mx-auto px-4 pb-16">
      <div className="text-center mb-8 anim-fade-up" style={{ animationDelay: "0.05s" }}>
        <div className="text-4xl mb-2">🎄🎁🎄</div>
        <h1 className="text-2xl sm:text-3xl font-semibold text-amber-50">
          Feliz Navidad 2026
        </h1>
        <p className="text-amber-100/85 text-sm mt-2 max-w-md mx-auto">
          Elige un regalo. Cada caja es una carta especial escrita por el resto de
          la familia.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-center sm:items-end justify-center gap-4 sm:gap-5">
        <GiftBox
          href="/solange?preview=1"
          name="Danita"
          subtitle="Solange · Desde España"
          emoji="🎁"
          delay="0.25s"
        />
        <GiftBox
          href="/ornella?preview=1"
          name="Ornella"
          subtitle="Ma · El regalo principal"
          emoji="🎀"
          featured
          delay="0.15s"
        />
        <GiftBox
          href="/susana?preview=1"
          name="Susana"
          subtitle="Abuela · Con cariño"
          emoji="🎁"
          delay="0.35s"
        />
      </div>

      <p
        className="mt-10 text-center text-amber-200/50 text-xs anim-fade-up"
        style={{ animationDelay: "0.55s" }}
      >
        Navidad 2026 · Tres cartas · Un solo corazón de familia
      </p>
    </div>
  );
}

export default function HomePage() {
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
        setPhase("gifts");
        setShowConfetti(true);
      }, 1100);
      return () => clearTimeout(t);
    }
  }, [opened, phase]);

  const handleOpen = () => {
    if (!canOpen || phase !== "sealed") return;
    setPhase("opening");
    setTimeout(() => {
      setPhase("gifts");
      setShowConfetti(true);
    }, 1100);
  };

  useEffect(() => {
    if (!showConfetti) return;
    const t = setTimeout(() => setShowConfetti(false), 3500);
    return () => clearTimeout(t);
  }, [showConfetti]);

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
        {phase === "gifts" ? (
          <ThreeGifts />
        ) : (
          <>
            <Seal onOpen={handleOpen} canOpen={canOpen} opening={phase === "opening"} />
            {!opened && phase === "sealed" && (
              <Countdown days={days} hours={hours} mins={mins} secs={secs} />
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
