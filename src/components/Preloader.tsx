"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export const PRELOADER_DURATION = 2.1;
const EXIT_DURATION = 0.6;

export function Preloader() {
  const [visible, setVisible] = useState(true);
  // Once the exit animation kicks off, the overlay is also forced out of the
  // DOM on a plain wall-clock timer (not tied to rAF/animation completion).
  // If the tab is throttled or backgrounded mid-fade, framer-motion's exit
  // transition can freeze at a partial opacity — a fixed, full-screen,
  // semi-opaque layer would then silently block the entire page forever.
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const hideTimer = setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = "";
    }, PRELOADER_DURATION * 1000);
    const unmountTimer = setTimeout(
      () => setMounted(false),
      (PRELOADER_DURATION + EXIT_DURATION + 0.5) * 1000,
    );
    return () => {
      clearTimeout(hideTimer);
      clearTimeout(unmountTimer);
    };
  }, []);

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[300] flex flex-col items-center justify-center bg-background"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: EXIT_DURATION, ease: [0.6, 0, 0.4, 1] }}
        >
          <motion.div
            className="flex flex-col items-center gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.5 }}
          >
            <motion.svg
              width="72"
              height="72"
              viewBox="0 0 72 72"
              fill="none"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.rect
                x="4"
                y="4"
                width="64"
                height="64"
                stroke="var(--gold)"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.1, ease: "easeInOut" }}
              />
              <text
                x="36"
                y="34"
                textAnchor="middle"
                fill="var(--foreground)"
                fontSize="15"
                fontFamily="var(--font-display), serif"
                letterSpacing="1"
              >
                MV
              </text>
              <text
                x="36"
                y="52"
                textAnchor="middle"
                fill="var(--gold)"
                fontSize="7"
                letterSpacing="3"
              >
                VERO
              </text>
            </motion.svg>
            <motion.div
              className="h-px w-24 origin-center bg-gold-soft"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            />
            <motion.p
              className="eyebrow"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              Mafia Vero — Минск
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
