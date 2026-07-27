"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { EVENTS } from "@/lib/content";

export function Events() {
  const [hovered, setHovered] = useState(0);

  return (
    <section id="events" className="relative bg-surface px-6 py-28 md:px-10 md:py-36">
      <Reveal className="mb-16 max-w-2xl">
        <p className="eyebrow mb-6">Events</p>
        <h2 className="font-display text-4xl text-foreground sm:text-5xl md:text-6xl">
          Формат под каждый повод
        </h2>
      </Reveal>

      <div className="mx-auto grid max-w-[1500px] gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="divide-y divide-border border-y border-border">
          {EVENTS.map((event, i) => (
            <button
              key={event.id}
              onMouseEnter={() => setHovered(i)}
              data-cursor="Обсудить"
              className="group flex w-full items-center justify-between gap-5 py-6 text-left transition-colors md:gap-6 md:py-9"
            >
              <div className="flex items-center gap-5 md:items-baseline md:gap-8">
                <span className="hidden font-display text-sm text-muted sm:block">0{i + 1}</span>
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-sm border border-border lg:hidden">
                  <Image src={event.photo.src} alt={event.photo.alt} fill sizes="56px" className="object-cover" />
                </div>
                <div>
                  <h3
                    className={`font-display text-xl uppercase transition-colors duration-300 sm:text-2xl md:text-4xl ${
                      hovered === i ? "text-gold" : "text-foreground"
                    }`}
                  >
                    {event.title}
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-silver">{event.copy}</p>
                </div>
              </div>
              <motion.span
                className="hidden shrink-0 text-xl text-gold sm:inline"
                animate={{ x: hovered === i ? 0 : -8, opacity: hovered === i ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              >
                →
              </motion.span>
            </button>
          ))}
        </div>

        <div className="relative hidden h-[460px] overflow-hidden rounded-sm border border-border lg:block">
          {EVENTS.map((event, i) => (
            <motion.div
              key={event.id}
              className="absolute inset-0"
              animate={{ opacity: hovered === i ? 1 : 0 }}
              transition={{ duration: 0.6 }}
            >
              <Image src={event.photo.src} alt={event.photo.alt} fill sizes="45vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-end p-10">
                <p className="eyebrow mb-3">{event.ru}</p>
                <p className="max-w-xs text-sm leading-relaxed text-foreground/90">{event.copy}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
