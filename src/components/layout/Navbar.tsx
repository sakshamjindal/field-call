"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import { Button } from "@/components/ui/Button";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-ink/92 backdrop-blur-2xl border-b border-white/5">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 lg:px-[52px] flex h-[66px] items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5">
          <div className="w-[34px] h-[34px] bg-accent2 rounded-[9px] flex items-center justify-center">
            <Phone className="w-[18px] h-[18px] text-white" />
          </div>
          <span className="font-serif text-[21px] text-white tracking-tight">
            FieldCall
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-9">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-white/60 hover:text-white transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop actions */}
        <div className="hidden md:flex items-center gap-3">
          <Button variant="ghost" size="sm" className="text-white/65 hover:text-white">
            Sign in
          </Button>
          <button className="bg-accent2 text-white text-[13px] font-medium px-5 py-2.5 rounded-full hover:bg-accent hover:-translate-y-px transition-all duration-200 cursor-pointer">
            Start free trial
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-white p-1.5"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden bg-ink border-t border-white/5"
          >
            <div className="px-6 py-5 space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block py-2.5 text-sm text-white/60 hover:text-white transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4">
                <button className="w-full bg-accent2 text-white text-[13px] font-medium py-3 rounded-full cursor-pointer">
                  Start free trial
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
