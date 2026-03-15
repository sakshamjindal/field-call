"use client";

import { motion } from "framer-motion";
import { ArrowRight, Phone, Calendar, MapPin, MessageSquare } from "lucide-react";
import { HERO, HERO_CALL } from "@/lib/constants";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { heroReveal, heroChild } from "@/lib/animations";

function Waveform() {
  const heights = [10, 20, 14, 24, 10, 18, 22, 12, 16, 8];
  return (
    <div className="flex items-center gap-[3px] h-7 mb-2.5">
      {heights.map((h, i) => (
        <div
          key={i}
          className="w-[3px] rounded-full bg-accent2"
          style={{
            height: `${h}px`,
            animation: `wave 1.1s ease-in-out infinite`,
            animationDelay: `${i * 0.08}s`,
          }}
        />
      ))}
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[linear-gradient(150deg,#0F0E0C_0%,#1A1812_40%,#22200F_70%,#111007_100%)]">
      {/* Noise texture */}
      <div
        className="absolute inset-0 opacity-35 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.08'/%3E%3C/svg%3E")`,
        }}
      />
      {/* Green glow — top right */}
      <div className="absolute w-[700px] h-[700px] rounded-full bg-[radial-gradient(circle,rgba(42,143,84,0.18)_0%,transparent_70%)] -top-[100px] -right-[50px] pointer-events-none" />
      {/* Rust glow — bottom left */}
      <div className="absolute w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,rgba(184,92,42,0.12)_0%,transparent_70%)] bottom-[100px] left-[100px] pointer-events-none" />

      <Container className="relative z-10 pt-20 pb-0 lg:pt-0">
        <motion.div
          variants={heroReveal}
          initial="hidden"
          animate="visible"
          className="grid lg:grid-cols-[1fr_420px] gap-16 lg:gap-20 items-center"
        >
          {/* Left — Copy */}
          <div>
            <motion.div variants={heroChild}>
              <Badge>{HERO.eyebrow}</Badge>
            </motion.div>

            <motion.h1
              variants={heroChild}
              className="mt-7 font-serif text-[clamp(46px,5.8vw,74px)] text-white leading-[1.03] tracking-tight"
            >
              Every call
              <br />
              answered.
              <br />
              <em className="italic text-white/50">{HERO.headlineEm}</em>
            </motion.h1>

            <motion.p
              variants={heroChild}
              className="mt-6 text-[17px] text-white/55 leading-[1.7] max-w-[420px] font-light"
            >
              {HERO.subheadline}
            </motion.p>

            <motion.div variants={heroChild} className="mt-10 flex items-center gap-4">
              <a
                href="#"
                className="inline-block bg-accent2 text-white text-[15px] font-medium px-7 py-3.5 rounded-full hover:bg-accent hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(42,143,84,0.35)] transition-all duration-200"
              >
                {HERO.cta1}
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 text-[15px] text-white/65 hover:text-white transition-colors duration-200 group"
              >
                {HERO.cta2}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </a>
            </motion.div>

            {/* Stats row */}
            <motion.div
              variants={heroChild}
              className="mt-13 pt-10 border-t border-white/7 flex gap-8"
            >
              {HERO.stats.map((stat) => (
                <div key={stat.label}>
                  <div className="font-serif text-[30px] text-white">{stat.value}</div>
                  <div className="text-xs text-white/40 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Live call mockup stack */}
          <motion.div variants={heroChild} className="space-y-3">
            {/* Call card */}
            <div
              className="bg-white/7 border border-white/12 backdrop-blur-3xl rounded-[20px] p-5"
              style={{ animation: "slideUp 0.7s ease-out both" }}
            >
              <div className="flex items-center gap-2.5 mb-3.5 pb-3.5 border-b border-white/8">
                <div className="w-[38px] h-[38px] rounded-full bg-gradient-to-br from-accent2 to-accent flex items-center justify-center shrink-0">
                  <Phone className="w-[18px] h-[18px] text-white" />
                </div>
                <div>
                  <div className="text-[13px] font-medium text-white/90">
                    {HERO_CALL.agentName}
                  </div>
                  <div className="text-[11px] text-white/45 flex items-center gap-1.5 mt-0.5">
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#4ade80]"
                      style={{ animation: "blink 1.4s infinite" }}
                    />
                    Live call &middot; 1:47
                  </div>
                </div>
              </div>
              <Waveform />
              <p className="text-xs text-white/65 leading-relaxed">
                <strong className="text-white/90 font-medium">Agent:</strong>{" "}
                {HERO_CALL.transcript}
              </p>
            </div>

            {/* Booking card */}
            <div
              className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl p-4"
              style={{ animation: "slideUp 0.7s ease-out 0.35s both" }}
            >
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-[11px] font-semibold text-white/40 uppercase tracking-[0.06em]">
                  New booking confirmed
                </span>
                <span className="text-[11px] font-medium text-[#4ade80] bg-[#4ade80]/14 border border-[#4ade80]/28 rounded-full px-2.5 py-0.5">
                  Booked ✓
                </span>
              </div>
              <p className="text-sm font-medium text-white/90 mb-1.5">{HERO_CALL.booking.job}</p>
              <div className="space-y-1">
                <p className="text-xs text-white/45 flex items-center gap-1.5">
                  <Calendar className="w-3 h-3 shrink-0" />
                  {HERO_CALL.booking.date}
                </p>
                <p className="text-xs text-white/45 flex items-center gap-1.5">
                  <MapPin className="w-3 h-3 shrink-0" />
                  {HERO_CALL.booking.address}
                </p>
              </div>
            </div>

            {/* SMS notification */}
            <div
              className="flex items-start gap-2.5 bg-white/4 border border-white/8 rounded-[14px] p-3"
              style={{ animation: "slideUp 0.7s ease-out 0.5s both" }}
            >
              <div className="w-8 h-8 rounded-lg bg-rust/20 flex items-center justify-center shrink-0">
                <MessageSquare className="w-[15px] h-[15px] text-[#d4845a]" />
              </div>
              <div className="text-[11px] text-white/55 leading-relaxed">
                <strong className="text-white/80 block text-xs mb-0.5">
                  {HERO_CALL.sms.label}
                </strong>
                {HERO_CALL.sms.text}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
