"use client";

import { useRef } from "react";

/**
 * Lightweight CSS/SVG stand-in for the 3D chip, used on low-power devices
 * and when reduced motion is requested so mobile stays fast and battery-friendly.
 */
export function ChipFallback() {
  const ref = useRef<HTMLDivElement>(null);

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `rotateY(${px * 22}deg) rotateX(${-py * 16}deg)`;
  }

  function onLeave() {
    if (ref.current) ref.current.style.transform = "rotateY(0deg) rotateX(0deg)";
  }

  return (
    <div
      className="relative mx-auto flex h-[260px] w-[260px] items-center justify-center sm:h-[320px] sm:w-[320px]"
      style={{ perspective: "900px" }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <div
        ref={ref}
        className="relative flex h-full w-full items-center justify-center rounded-full transition-transform duration-300 ease-out"
        style={{
          background:
            "radial-gradient(circle at 35% 30%, #221d17 0%, #100e0c 55%, #0a0908 100%)",
          border: "6px dashed #b9925a",
          boxShadow:
            "0 40px 80px -20px rgba(0,0,0,0.7), inset 0 0 0 14px #100e0c, inset 0 0 0 15px rgba(185,146,90,0.4)",
        }}
      >
        <div className="flex flex-col items-center gap-2 text-center">
          <span className="font-display text-xl tracking-[0.08em] text-gold sm:text-2xl">MAFIA</span>
          <span className="text-[0.6rem] uppercase tracking-[0.3em] text-foreground/70">Vero · Est. 2011</span>
        </div>
        <div className="absolute left-[10%] top-[10%] h-[70%] w-[16%] rounded-full bg-white/10 blur-md" />
      </div>
    </div>
  );
}
