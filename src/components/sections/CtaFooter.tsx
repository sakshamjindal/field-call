"use client";

import { CTA } from "@/lib/constants";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

export function CtaFooter() {
  return (
    <section className="bg-accent py-24 lg:py-28">
      <AnimateOnScroll>
        <div className="max-w-[600px] mx-auto text-center px-6">
          <h2 className="font-serif text-[clamp(36px,4vw,52px)] text-white leading-[1.08] tracking-tight mb-5">
            {CTA.headline}
          </h2>
          <p className="text-[17px] text-white/70 font-light leading-relaxed mb-9">
            {CTA.subheadline}
          </p>
          <div className="flex items-center justify-center gap-4">
            <a
              href="#"
              className="inline-block bg-white text-accent text-[15px] font-semibold px-7 py-3.5 rounded-full hover:bg-white/92 hover:-translate-y-0.5 transition-all duration-200"
            >
              {CTA.cta1}
            </a>
            <a
              href="#"
              className="inline-block text-white/80 text-[15px] border border-white/30 px-7 py-3.5 rounded-full hover:border-white/70 hover:text-white transition-all duration-200"
            >
              {CTA.cta2}
            </a>
          </div>
        </div>
      </AnimateOnScroll>
    </section>
  );
}
