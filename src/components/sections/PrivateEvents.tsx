"use client";

import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { PHOTOS, PRIVATE_OCCASIONS } from "@/lib/content";

export function PrivateEvents() {
  return (
    <section id="private" className="relative overflow-hidden bg-surface px-6 py-28 md:px-10 md:py-36">
      <Image
        src={PHOTOS.privateEvents.src}
        alt={PHOTOS.privateEvents.alt}
        fill
        sizes="100vw"
        className="object-cover opacity-[0.14]"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 60% at 85% 20%, rgba(185,146,90,0.16), transparent 60%), linear-gradient(180deg, rgba(13,12,11,0.75) 0%, rgba(13,12,11,0.92) 100%)",
        }}
      />
      <div className="relative mx-auto max-w-[1500px] text-center">
        <Reveal>
          <p className="eyebrow mb-6 justify-center">For You</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="font-display text-5xl leading-[1.02] text-foreground sm:text-6xl md:text-7xl">
            YOUR NIGHT.
            <br />
            <span className="text-gold italic">YOUR RULES.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mx-auto mt-8 max-w-lg text-base leading-relaxed text-silver">
            Событие создаётся именно для вас — под ваш круг гостей, ваш стиль
            и ваш повод.
          </p>
        </Reveal>

        <Reveal delay={0.24} className="mt-14 flex flex-wrap justify-center gap-4">
          {PRIVATE_OCCASIONS.map((occasion) => (
            <span
              key={occasion}
              className="rounded-full border border-border-strong px-6 py-3 text-xs uppercase tracking-[0.2em] text-foreground/90 transition-colors hover:border-gold hover:text-gold"
            >
              {occasion}
            </span>
          ))}
        </Reveal>

        <Reveal delay={0.32} className="mt-14">
          <MagneticButton href="#booking" variant="outline" cursorLabel="Заявка">
            Создать мою ночь
          </MagneticButton>
        </Reveal>
      </div>
    </section>
  );
}
