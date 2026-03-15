"use client";

import { motion } from "framer-motion";
import { LayoutGrid, Phone, Calendar, Settings } from "lucide-react";
import { DASHBOARD } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

const sidebarIcons = [LayoutGrid, Phone, Calendar, Settings];

export function Dashboard() {
  return (
    <section className="bg-cream py-28 lg:py-32">
      <Container>
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left — Copy */}
          <AnimateOnScroll>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent2 mb-4">
                FieldCall Dashboard
              </p>
              <h2 className="font-serif text-[clamp(36px,4.2vw,54px)] text-ink leading-[1.08] tracking-tight mb-4">
                Every call.
                <br />
                Every booking.
                <br />
                <em className="italic text-ink3">One place.</em>
              </h2>
              <p className="text-[17px] text-ink3 font-light max-w-[420px] leading-relaxed mb-8">
                See your full call log, replay recordings, track booked revenue, and configure your agent — all
                in a clean dashboard.
              </p>
              <a
                href="#"
                className="inline-block bg-accent2 text-white text-[15px] font-medium px-7 py-3.5 rounded-full hover:bg-accent hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(42,143,84,0.35)] transition-all duration-200"
              >
                See the dashboard live
              </a>
            </div>
          </AnimateOnScroll>

          {/* Right — Dashboard mockup */}
          <AnimateOnScroll>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="bg-ink rounded-[22px] overflow-hidden border border-white/6 shadow-[0_40px_80px_rgba(15,14,12,0.22)]"
            >
              {/* Window chrome */}
              <div className="bg-white/4 px-5 h-11 flex items-center gap-[7px] border-b border-white/5">
                <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
              </div>

              <div className="grid grid-cols-[180px_1fr]">
                {/* Sidebar */}
                <div className="border-r border-white/5 py-4 hidden md:block">
                  {DASHBOARD.sidebarItems.map((item, i) => {
                    const Icon = sidebarIcons[i];
                    const isActive = i === 0;
                    return (
                      <div
                        key={item}
                        className={`flex items-center gap-2.5 px-5 py-2.5 text-xs ${
                          isActive
                            ? "text-white/88 bg-white/5"
                            : "text-white/35"
                        }`}
                      >
                        <Icon className={`w-3.5 h-3.5 ${isActive ? "opacity-100" : "opacity-70"}`} />
                        {item}
                      </div>
                    );
                  })}
                </div>

                {/* Main content */}
                <div className="p-5">
                  {/* Metrics */}
                  <div className="grid grid-cols-2 gap-2.5 mb-4">
                    {DASHBOARD.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="bg-white/4 border border-white/7 rounded-xl p-3.5"
                      >
                        <p className="text-[10px] text-white/30 mb-1">{m.label}</p>
                        <p className="font-serif text-xl text-white/90">{m.value}</p>
                        <p
                          className={`text-[10px] mt-0.5 ${
                            "stable" in m && m.stable ? "text-white/30" : "text-[#4ade80]"
                          }`}
                        >
                          {m.change}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Call rows */}
                  <div className="space-y-1.5">
                    {DASHBOARD.calls.map((call) => (
                      <div
                        key={call.name}
                        className="flex items-center justify-between px-3 py-2.5 bg-white/3 rounded-[10px]"
                      >
                        <div>
                          <p className="text-xs font-medium text-white/80">{call.name}</p>
                          <p className="text-[11px] text-white/35">{call.type}</p>
                        </div>
                        <span
                          className={`text-[10px] font-medium px-2.5 py-0.5 rounded-full ${
                            call.status === "Booked"
                              ? "bg-[#4ade80]/14 text-[#4ade80]"
                              : "bg-[#fbbf24]/14 text-[#fbbf24]"
                          }`}
                        >
                          {call.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimateOnScroll>
        </div>
      </Container>
    </section>
  );
}
