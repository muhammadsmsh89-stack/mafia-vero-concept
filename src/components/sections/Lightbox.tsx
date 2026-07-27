"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { GALLERY_ITEMS } from "./galleryData";

export function Lightbox({
  index,
  onClose,
  onNav,
}: {
  index: number | null;
  onClose: () => void;
  onNav: (dir: 1 | -1) => void;
}) {
  const item = index !== null ? GALLERY_ITEMS[index] : null;

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="fixed inset-0 z-[250] flex items-center justify-center bg-background/95 p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <button
            onClick={onClose}
            aria-label="Закрыть"
            className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-border-strong text-foreground hover:border-gold hover:text-gold"
          >
            ✕
          </button>

          <button
            aria-label="Предыдущее фото"
            onClick={(e) => {
              e.stopPropagation();
              onNav(-1);
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl text-foreground/60 hover:text-gold md:left-10"
          >
            ←
          </button>
          <button
            aria-label="Следующее фото"
            onClick={(e) => {
              e.stopPropagation();
              onNav(1);
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-2xl text-foreground/60 hover:text-gold md:right-10"
          >
            →
          </button>

          <motion.div
            key={item.id}
            className="relative aspect-[4/5] w-full max-w-xl overflow-hidden rounded-sm border border-border-strong sm:aspect-video sm:max-w-3xl"
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <Image src={item.photo.src} alt={item.photo.alt} fill sizes="(min-width: 640px) 60vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-8">
              <div>
                <p className="font-display text-2xl text-foreground">{item.event}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-gold">{item.date}</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
