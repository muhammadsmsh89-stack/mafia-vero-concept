"use client";

import { Reveal } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function FinalCta() {
  return (
    <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden bg-background px-6 text-center md:px-10">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 60% at 50% 50%, rgba(185,146,90,0.14), transparent 65%), linear-gradient(180deg, #060505 0%, #0a0908 100%)",
        }}
      />
      <div className="bg-noise pointer-events-none absolute inset-0 opacity-50" />

      <div className="relative">
        <Reveal>
          <p className="eyebrow mb-8 justify-center">Mafia Vero</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display text-6xl uppercase leading-[0.95] text-foreground sm:text-7xl md:text-8xl lg:text-9xl">
            Ready to <span className="text-gradient-gold italic">play?</span>
          </h2>
        </Reveal>
        <Reveal delay={0.24} className="mt-14">
          <MagneticButton href="#booking" cursorLabel="Забронировать">
            Забронировать событие
          </MagneticButton>
        </Reveal>
      </div>
    </section>
  );
}
