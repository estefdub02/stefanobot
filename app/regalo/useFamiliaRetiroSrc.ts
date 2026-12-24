"use client";

import { useEffect, useState } from "react";

const NUM_PARTS = 13;

/** Carga la foto familiar desde public/regalo/b64_0.txt … b64_12.txt */
export function useFamiliaRetiroSrc(): string | null {
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const idxs = Array.from({ length: NUM_PARTS }, (_, i) => i);
        const parts = await Promise.all(
          idxs.map((i) =>
            fetch(`/regalo/b64_${i}.txt`).then((r) => {
              if (!r.ok) throw new Error(`b64_${i} ${r.status}`);
              return r.text();
            })
          )
        );
        if (cancelled) return;
        setSrc("data:image/jpeg;base64," + parts.map((p) => p.trim()).join(""));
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
