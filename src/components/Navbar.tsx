"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BRAND } from "@/lib/content";

const LINKS = [
  { href: "#story", label: "Философия" },
  { href: "#experience", label: "Experience" },
  { href: "#events", label: "События" },
  { href: "#pricing", label: "Цены" },
  { href: "#corporate", label: "Корпоративам" },
  { href: "#gallery", label: "Галерея" },
  { href: "#reviews", label: "Отзывы" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 2.3, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed inset-x-0 top-0 z-[140] transition-colors duration-500 ${
        scrolled ? "glass" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-5 md:px-10">
        <a href="#top" className="font-display text-lg tracking-[0.14em] text-foreground" data-cursor="Наверх">
          MAFIA <span className="text-gold">VERO</span>
        </a>

        <nav className="hidden items-center gap-9 lg:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[0.68rem] uppercase tracking-[0.2em] text-muted transition-colors hover:text-gold"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <a
            href={BRAND.phoneHref}
            className="hidden text-xs tracking-wide text-silver hover:text-gold md:block"
          >
            {BRAND.phone}
          </a>
          <a
            href="#booking"
            data-cursor="Забронировать"
            className="hidden rounded-full border border-border-strong px-5 py-2.5 text-[0.65rem] uppercase tracking-[0.22em] text-foreground transition-colors hover:border-gold hover:text-gold md:inline-flex"
          >
            Забронировать
          </a>
          <button
            aria-label="Меню"
            onClick={() => setOpen((o) => !o)}
            className="flex h-9 w-9 flex-col items-center justify-center gap-[5px] lg:hidden"
          >
            <span
              className={`h-px w-5 bg-foreground transition-transform ${open ? "translate-y-[3px] rotate-45" : ""}`}
            />
            <span
              className={`h-px w-5 bg-foreground transition-transform ${open ? "-translate-y-[3px] -rotate-45" : ""}`}
            />
          </button>
        </div>
      </div>

      {open && (
        <motion.nav
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="glass flex flex-col gap-1 border-t border-border px-6 py-6 lg:hidden"
        >
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="py-3 text-sm uppercase tracking-[0.2em] text-foreground"
            >
              {link.label}
            </a>
          ))}
          <a href={BRAND.phoneHref} className="py-3 text-sm text-gold">
            {BRAND.phone}
          </a>
        </motion.nav>
      )}
    </motion.header>
  );
}
