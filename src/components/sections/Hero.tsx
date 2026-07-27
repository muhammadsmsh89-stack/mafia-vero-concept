"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { ReactNode } from "react";
import { AdaptiveChip } from "@/components/three/AdaptiveChip";
import { PHOTOS, STATS } from "@/lib/content";

const ease = [0.16, 1, 0.3, 1] as const;
const base = 2.15;

function Line({ children, delay }: { children: ReactNode; delay: number }) {
  return (
    <span className="block overflow-hidden">
      <motion.span
        className="block"
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1.1, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-background">
      {/* Cinematic backdrop — real event photo, heavily graded for legibility */}
      <div className="absolute inset-0">
        <Image
          src={PHOTOS.heroBackground.src}
          alt={PHOTOS.heroBackground.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-45"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 50% at 78% 18%, rgba(185,146,90,0.16) 0%, rgba(185,146,90,0) 60%), radial-gradient(70% 60% at 15% 85%, rgba(185,146,90,0.1) 0%, rgba(6,5,5,0) 60%), linear-gradient(180deg, #0a0908 5%, #060505 62%, #050403 100%)",
          }}
        />
        <motion.div
          className="absolute -left-1/4 top-0 h-[140%] w-[60%] rotate-12 opacity-[0.05]"
          style={{
            background: "linear-gradient(90deg, transparent, #f3efe8, transparent)",
          }}
          initial={{ x: "-30%" }}
          animate={{ x: "160%" }}
          transition={{ duration: 7, delay: 1.2, repeat: Infinity, repeatDelay: 5, ease: "easeInOut" }}
        />
        <div className="bg-noise absolute inset-0" />
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_100%,transparent_40%,#060505_100%)]" />
      </div>

      <div className="relative mx-auto grid w-full max-w-[1600px] items-center gap-10 px-6 pt-28 md:grid-cols-[1.1fr_0.9fr] md:px-10 md:pt-20">
        <div>
          <motion.p
            className="eyebrow mb-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: base - 0.3 }}
          >
            Mafia Vero · № 1 клуб мафия-ивентов Беларуси
          </motion.p>

          <h1 className="font-display text-[15vw] font-semibold uppercase leading-[0.92] tracking-[-0.01em] text-foreground sm:text-[9vw] md:text-[6.4vw] lg:text-[5.2vw]">
            <Line delay={base}>THE ART</Line>
            <Line delay={base + 0.12}>
              <span className="text-gradient-gold italic">OF THE GAME</span>
            </Line>
          </h1>

          <motion.p
            className="mt-8 max-w-md text-sm leading-relaxed text-silver md:text-base"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: base + 0.6 }}
          >
            13 лет мы превращаем обычный вечер в историю, которую рассказывают
            ещё долго после финала. Корпоративы, частные вечера, особые
            события — с 2011 года.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap items-center gap-5"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: base + 0.75 }}
          >
            <a
              href="#booking"
              data-cursor="Забронировать"
              className="inline-flex items-center gap-3 rounded-full bg-gold px-8 py-4 text-xs uppercase tracking-[0.22em] text-[#0d0c0b] transition-transform hover:scale-[1.03]"
            >
              Забронировать событие
            </a>
            <a
              href="#story"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-silver transition-colors hover:text-gold"
            >
              Узнать историю ↓
            </a>
          </motion.div>

          <motion.div
            className="mt-16 grid max-w-lg grid-cols-2 gap-6 border-t border-border pt-8 sm:grid-cols-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: base + 1 }}
          >
            {STATS.map((s) => (
              <div key={s.label}>
                <p className="font-display text-xl text-gold md:text-2xl">{s.value}</p>
                <p className="mt-1 text-[0.65rem] uppercase leading-tight tracking-[0.14em] text-muted">
                  {s.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          className="relative hidden h-[420px] md:block lg:h-[520px]"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: base + 0.3, ease }}
        >
          <AdaptiveChip mode="scene" spin={0.14} />
        </motion.div>
      </div>

      <motion.div
        className="absolute inset-x-0 bottom-8 hidden flex-col items-center gap-3 md:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: base + 1.4 }}
      >
        <span className="text-[0.6rem] uppercase tracking-[0.3em] text-muted">Scroll</span>
        <motion.div
          className="h-10 w-px bg-gradient-to-b from-gold to-transparent"
          animate={{ scaleY: [0.4, 1, 0.4] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "top" }}
        />
      </motion.div>
    </section>
  );
}
