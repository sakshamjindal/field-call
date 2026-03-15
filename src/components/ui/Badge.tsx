import type { ReactNode } from "react";

export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 bg-accent2/15 border border-accent2/35 rounded-full px-3.5 py-1.5">
      <span
        className="h-[7px] w-[7px] rounded-full bg-accent2"
        style={{ animation: "blink 2s ease-in-out infinite" }}
      />
      <span className="text-[11px] font-semibold text-white/80 uppercase tracking-[0.08em]">
        {children}
      </span>
    </span>
  );
}
