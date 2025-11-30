// components/EchoJarBadge.tsx
import React from "react";

export function EchoJarBadge() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/70 bg-amber-500/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-200 shadow-[0_0_30px_rgba(245,158,11,0.7)]">
      <span className="h-1.5 w-1.5 rounded-full bg-amber-300 shadow-[0_0_14px_rgba(250,204,21,1)]" />
      EchoJar
    </span>
  );
}
