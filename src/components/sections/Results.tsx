"use client";

import { motion } from "framer-motion";
import { NUMBERS } from "@/lib/constants";
import { staggerContainer, fadeInUp } from "@/lib/animations";

export function Results() {
  return (
    <section className="bg-ink py-20 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 lg:px-[52px]">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-10"
        >
          {NUMBERS.map((item) => (
            <motion.div key={item.label} variants={fadeInUp} className="text-center">
              <div className="font-serif text-[clamp(36px,4vw,54px)] text-white leading-none">
                {item.value}
              </div>
              <p className="text-[13px] text-white/40 mt-2 font-light">{item.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
