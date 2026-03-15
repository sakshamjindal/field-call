"use client";

import { motion } from "framer-motion";
import {
  Clock,
  Activity,
  BarChart3,
  Calendar,
  AlertCircle,
  Phone as PhoneIcon,
} from "lucide-react";
import { BENTO_CARDS } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { staggerContainer, cardReveal } from "@/lib/animations";

const iconMap: Record<string, React.ElementType> = {
  Clock,
  Activity,
  BarChart: BarChart3,
  Calendar,
};

const triageIcons: Record<string, { icon: React.ElementType; bg: string; stroke: string }> = {
  urgent: { icon: AlertCircle, bg: "#FEE2E2", stroke: "#DC2626" },
  booked: { icon: PhoneIcon, bg: "#DCFCE7", stroke: "#16A34A" },
  later: { icon: Calendar, bg: "#FEF9C3", stroke: "#CA8A04" },
};

const triageBadgeStyles: Record<string, string> = {
  urgent: "bg-red-100 text-red-600",
  booked: "bg-green-100 text-green-600",
  later: "bg-yellow-100 text-yellow-600",
};

export function Transform() {
  return (
    <section id="product" className="py-28 lg:py-32">
      <Container>
        <AnimateOnScroll>
          <div className="mb-14">
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent2 mb-4">
              The platform
            </p>
            <h2 className="font-serif text-[clamp(36px,4.2vw,54px)] text-ink leading-[1.08] tracking-tight mb-4">
              Built for the trades.
              <br />
              <em className="italic text-ink3">Not a call center.</em>
            </h2>
            <p className="text-[17px] text-ink3 font-light max-w-[520px] leading-relaxed">
              FieldCall handles your phones so you can stay on the job. Nothing to configure,
              nobody to train.
            </p>
          </div>
        </AnimateOnScroll>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-3.5"
        >
          {BENTO_CARDS.map((card) => {
            const Icon = iconMap[card.icon];
            const isSpan = "span" in card && card.span;
            const isDark = "dark" in card && card.dark;
            const isCream = "cream" in card && card.cream;

            return (
              <motion.div
                key={card.title}
                variants={cardReveal}
                className={`rounded-[20px] p-7 lg:p-8 overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_48px_rgba(15,14,12,0.07)] ${
                  isSpan ? "md:col-span-2" : ""
                } ${
                  isDark
                    ? "bg-ink border border-transparent"
                    : isCream
                    ? "bg-cream border border-border"
                    : "bg-white border border-border"
                }`}
              >
                {/* Icon */}
                <div
                  className={`w-[42px] h-[42px] rounded-xl flex items-center justify-center mb-5 ${
                    isDark
                      ? "bg-white/8"
                      : "bg-accent-pale"
                  }`}
                >
                  <Icon
                    className={`w-[22px] h-[22px] ${
                      isDark ? "text-white/70" : "text-accent2"
                    }`}
                    strokeWidth={2.5}
                  />
                </div>

                <h3
                  className={`text-lg font-semibold leading-snug mb-2.5 ${
                    isDark ? "text-white" : "text-ink"
                  }`}
                >
                  {card.title}
                </h3>
                <p
                  className={`text-[13px] leading-relaxed font-light ${
                    isDark ? "text-white/45" : "text-ink3"
                  } ${isSpan ? "max-w-[380px]" : ""}`}
                >
                  {card.description}
                </p>

                {/* Schedule mini-UI (dark card) */}
                {"schedule" in card && card.schedule && (
                  <div className="mt-5 space-y-1.5">
                    {card.schedule.map((row) => (
                      <div
                        key={row.time}
                        className="flex items-center gap-2.5 px-3 py-2.5 rounded-[10px] bg-white/6 border border-white/7"
                      >
                        <span className="text-[11px] text-white/35 w-[48px] shrink-0">
                          {row.time}
                        </span>
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ background: row.color }}
                        />
                        <span className="text-xs text-white/70 flex-1">{row.job}</span>
                        <span
                          className="text-[10px] font-medium px-2 py-0.5 rounded-full shrink-0"
                          style={{ background: row.badgeBg, color: row.color }}
                        >
                          {row.badge}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Triage list */}
                {"triage" in card && card.triage && (
                  <div className="mt-5 space-y-1.5">
                    {card.triage.map((row) => {
                      const ti = triageIcons[row.type];
                      const TIcon = ti.icon;
                      return (
                        <div
                          key={row.title}
                          className="flex items-center gap-2.5 px-3 py-2.5 rounded-[10px] border border-border2 bg-[#FAFAF8]"
                        >
                          <div
                            className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                            style={{ background: ti.bg }}
                          >
                            <TIcon
                              className="w-3.5 h-3.5"
                              style={{ color: ti.stroke }}
                              strokeWidth={2.5}
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-medium text-ink">{row.title}</p>
                            <p className="text-[11px] text-ink3">{row.sub}</p>
                          </div>
                          <span
                            className={`text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${triageBadgeStyles[row.type]}`}
                          >
                            {row.badge}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Stats 2x2 grid */}
                {"stats" in card && card.stats && (
                  <div className="mt-5 grid grid-cols-2 gap-2.5">
                    {card.stats.map((s) => (
                      <div
                        key={s.label}
                        className="bg-accent-pale rounded-xl p-3.5 text-center"
                      >
                        <div className="font-serif text-[30px] text-accent leading-none">
                          {s.value}
                        </div>
                        <div className="text-[11px] text-accent/70 mt-1">{s.label}</div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
