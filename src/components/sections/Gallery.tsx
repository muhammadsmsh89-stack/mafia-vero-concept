"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { Lightbox } from "./Lightbox";
import { GALLERY_ITEMS } from "./galleryData";

const SPANS = [
  "sm:col-span-2 sm:row-span-2",
  "sm:col-span-1 sm:row-span-1",
  "sm:col-span-1 sm:row-span-1",
  "sm:col-span-1 sm:row-span-2",
  "sm:col-span-1 sm:row-span-1",
  "sm:col-span-2 sm:row-span-1",
  "sm:col-span-1 sm:row-span-1",
  "sm:col-span-1 sm:row-span-1",
];

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null);

  return (
    <section id="gallery" className="relative bg-surface px-6 py-28 md:px-10 md:py-36">
      <Reveal className="mb-16 max-w-2xl">
        <p className="eyebrow mb-6">Visual Gallery</p>
        <h2 className="font-display text-4xl text-foreground sm:text-5xl md:text-6xl">
          Кадры с наших вечеров
        </h2>
      </Reveal>

      <div className="mx-auto grid max-w-[1500px] auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[200px] sm:grid-cols-4 md:gap-4">
        {GALLERY_ITEMS.map((item, i) => (
          <motion.button
            key={item.id}
            onClick={() => setIndex(i)}
            data-cursor="Открыть"
            className={`group relative overflow-hidden rounded-sm border border-border ${SPANS[i % SPANS.length]}`}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: (i % 4) * 0.06 }}
          >
            <Image
              src={item.photo.src}
              alt={item.photo.alt}
              fill
              sizes="(min-width: 768px) 25vw, 50vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="absolute inset-x-0 bottom-0 translate-y-2 p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              <p className="text-xs text-foreground">{item.event}</p>
              <p className="text-[0.65rem] uppercase tracking-[0.16em] text-gold">{item.date}</p>
            </div>
          </motion.button>
        ))}
      </div>

      <Lightbox
        index={index}
        onClose={() => setIndex(null)}
        onNav={(dir) =>
          setIndex((prev) => {
            if (prev === null) return prev;
            const len = GALLERY_ITEMS.length;
            return (prev + dir + len) % len;
          })
        }
      />
    </section>
  );
}
