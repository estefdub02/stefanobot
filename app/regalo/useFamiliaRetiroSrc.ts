"use client";

import { useEffect, useState } from "react";

const NUM_PARTS = 8;

/** Carga la fotografía familiar WebP desde public/regalo/b64_0.txt … b64_7.txt. */
export function useFamiliaRetiroSrc(): string | null {
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const parts = await Promise.all(
          Array.from({ length: NUM_PARTS }, async (_, i) => {
            const response = await fetch(`/regalo/b64_${i}.txt`);
            if (!response.ok) throw new Error(`b64_${i} ${response.status}`);
            return (await response.text()).trim();
          })
        );

        const base64 = parts.join("");
        if (base64.length !== 43792 || !base64.startsWith("UklGR")) {
          throw new Error("La fotografía familiar está incompleta.");
        }
        if (!cancelled) setSrc(`data:image/webp;base64,${base64}`);
      } catch (error) {
        console.error("[regalo] No se pudo cargar la fotografía familiar:", error);
        if (!cancelled) setSrc(null);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return src;
}
