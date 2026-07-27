"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { EXPERIENCE_PILLARS } from "@/lib/content";

export function Experience() {
  return (
    <section id="experience" className="relative bg-background px-6 py-28 md:px-10 md:py-36">
      <Reveal className="mx-auto mb-16 max-w-3xl text-center">
        <p className="eyebrow mb-6 justify-center">The Experience</p>
        <h2 className="font-display text-4xl text-foreground sm:text-5xl md:text-6xl">
          Четыре слоя одного вечера
        </h2>
      </Reveal>

      <div className="mx-auto grid max-w-[1500px] gap-5 sm:grid-cols-2">
        {EXPERIENCE_PILLARS.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.08} className="group relative h-[360px] overflow-hidden rounded-sm sm:h-[440px]">
            <div data-cursor="Смотреть" className="absolute inset-0 cursor-pointer">
              <motion.div
                className="absolute inset-0"
                initial={{ scale: 1 }}
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <Image
                  src={p.photo.src}
                  alt={p.photo.alt}
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/55 to-background/10" />
              <div className="bg-noise absolute inset-0 opacity-30" />
              <div className="absolute inset-0 border border-border transition-colors duration-500 group-hover:border-gold-soft" />

              <div className="absolute inset-0 flex flex-col justify-between p-8 md:p-10">
                <span className="font-display text-7xl text-foreground/15 transition-colors duration-500 group-hover:text-gold/30 md:text-8xl">
                  0{i + 1}
                </span>

                <div>
                  <h3 className="font-display text-3xl uppercase tracking-tight text-foreground md:text-4xl">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-xs uppercase tracking-[0.25em] text-gold">{p.ru}</p>
                  <p className="mt-4 max-w-xs text-sm leading-relaxed text-foreground/85 md:text-base">
                    {p.copy}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
