"use client";

import { useEffect, useState } from "react";

/** Carga la foto familiar desde public/regalo/b64.txt */
export function useFamiliaRetiroSrc(): string | null {
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const b64 = await fetch("/regalo/b64.txt").then((r) => r.text());
        if (cancelled) return;
        setSrc("data:image/jpeg;base64," + b64.trim());
      } catch {
        if (!cancelled) setSrc(null);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return src;
}
