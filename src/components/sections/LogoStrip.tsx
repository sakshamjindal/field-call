"use client";

import { LOGO_STRIP } from "@/lib/constants";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

export function LogoStrip() {
  return (
    <section className="bg-cream border-t border-border border-b border-border py-9 overflow-hidden">
      <AnimateOnScroll>
        <p className="text-center text-xs text-ink3 mb-6 tracking-[0.04em]">
          {LOGO_STRIP.headline}
        </p>
      </AnimateOnScroll>
      <div className="flex items-center justify-center gap-13 flex-wrap px-6">
        {LOGO_STRIP.logos.map((name) => (
          <span
            key={name}
            className="font-serif text-[17px] text-ink/15 tracking-tight"
          >
            {name}
          </span>
        ))}
      </div>
    </section>
  );
}
