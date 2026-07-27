"use client";

import { TextReveal } from "@/components/ui/Reveal";
import { BRAND } from "@/lib/content";

export function Manifesto() {
  return (
    <section id="story" className="relative bg-background px-6 py-32 md:px-10 md:py-48">
      <div className="mx-auto max-w-5xl">
        <p className="eyebrow mb-10">С {BRAND.foundedYear} года</p>
        <p className="font-display text-[9vw] font-semibold uppercase leading-[1.02] text-foreground sm:text-6xl md:text-7xl lg:text-8xl">
          <TextReveal text={`${BRAND.yearsActive} лет мы создаём`} />
          <br />
          <TextReveal text="мгновения," className="text-gold" stagger={0.08} />
          <br />
          <TextReveal text="которые не забываются." stagger={0.06} />
        </p>
      </div>
    </section>
  );
}
