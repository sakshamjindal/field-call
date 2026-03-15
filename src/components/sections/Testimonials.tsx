"use client";

import { motion } from "framer-motion";
import { TESTIMONIALS } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { staggerContainer, cardReveal } from "@/lib/animations";

export function Testimonials() {
  return (
    <section id="stories" className="py-28 lg:py-32">
      <Container>
        <AnimateOnScroll>
          <div className="text-center max-w-[560px] mx-auto mb-14">
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent2 mb-4">
              Customer stories
            </p>
            <h2 className="font-serif text-[clamp(36px,4.2vw,54px)] text-ink leading-[1.08] tracking-tight">
              The results speak
              <br />
              <em className="italic text-ink3">for themselves.</em>
            </h2>
          </div>
        </AnimateOnScroll>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-4"
        >
          {TESTIMONIALS.map((t) => (
            <motion.div
              key={t.name}
              variants={cardReveal}
              className="bg-white border border-border rounded-[20px] p-7 relative"
            >
              {/* Quote mark */}
              <span className="absolute top-4 right-5 font-serif text-[72px] text-accent-pale leading-none select-none pointer-events-none">
                &ldquo;
              </span>

              <p className="text-sm text-ink2 leading-[1.7] font-light mb-6 relative z-10">
                {t.quote}
              </p>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-cream flex items-center justify-center shrink-0">
                  <span className="font-serif text-base text-ink2">{t.initial}</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink">{t.name}</p>
                  <p className="text-xs text-ink3">{t.business}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
