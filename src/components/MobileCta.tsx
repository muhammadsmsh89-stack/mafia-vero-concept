"use client";

import { motion } from "framer-motion";

export function MobileCta() {
  return (
    <motion.div
      className="fixed inset-x-0 bottom-0 z-[150] flex md:hidden"
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ delay: 2.4, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <a
        href="#booking"
        className="glass flex w-full items-center justify-center gap-2 border-t border-border-strong py-4 text-xs uppercase tracking-[0.24em] text-gold"
      >
        Забронировать
      </a>
    </motion.div>
  );
}
