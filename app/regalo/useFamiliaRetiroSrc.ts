"use client";

import { useEffect, useState } from "react";

/** Carga la foto familiar desde partes en /public/regalo/ */
export function useFamiliaRetiroSrc(): string | null {
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const parts = await Promise.all(
          [0, 1, 2, 3, 4].map((i) =>
            fetch(`/regalo/b64_${i}.txt`).then((r) => r.text())
          )
        );
        if (cancelled) return;
        setSrc("data:image/jpeg;base64," + parts.join(""));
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
