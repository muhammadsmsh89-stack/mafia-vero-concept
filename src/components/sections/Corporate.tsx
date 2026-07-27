"use client";

import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { CLIENT_LOGOS, CORPORATE_INCLUDES, CORPORATE_OFFER, PHOTOS } from "@/lib/content";

export function Corporate() {
  return (
    <section id="corporate" className="relative border-y border-border bg-background px-6 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-16 lg:grid-cols-[1fr_1fr]">
          <div>
            <Reveal>
              <p className="eyebrow mb-6">For Business</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-display text-4xl leading-[1.05] text-foreground sm:text-5xl md:text-6xl">
                YOUR TEAM.
                <br />
                ONE TABLE.
                <br />
                <span className="text-gold italic">A THOUSAND STORIES.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-8 max-w-md text-base leading-relaxed text-silver">
                Мы забираем 100% вопросов по подготовке на себя — от локации
                до реквизита. Вам остаётся прийти и наблюдать, как ваша
                команда раскрывается за одну игру.
              </p>
            </Reveal>
            <Reveal delay={0.24} className="mt-10">
              <MagneticButton href="#booking" cursorLabel="Заявка">
                Организовать корпоратив
              </MagneticButton>
            </Reveal>
          </div>

          <div className="grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2">
            {CORPORATE_OFFER.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08} className="bg-surface p-8">
                <p className="font-display text-lg uppercase text-gold">{item.title}</p>
                <p className="mt-3 text-base leading-relaxed text-silver">{item.ru}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="mt-16 flex flex-wrap gap-x-10 gap-y-4 border-t border-border pt-10">
          {CORPORATE_INCLUDES.map((item) => (
            <p key={item} className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-muted">
              <span className="h-1 w-1 rounded-full bg-gold" />
              {item}
            </p>
          ))}
        </Reveal>

        <Reveal delay={0.1} className="relative mt-20 h-[280px] overflow-hidden rounded-sm border border-border sm:h-[360px]">
          <Image
            src={PHOTOS.corporate.src}
            alt={PHOTOS.corporate.alt}
            fill
            sizes="(min-width: 1500px) 1500px, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-8">
            <p className="eyebrow">Hilti · afterparty</p>
            <p className="mt-2 max-w-md text-sm text-foreground/90 md:text-base">
              Так это выглядит вживую — реальный кадр с корпоратива Hilti.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.16} className="mt-16">
          <p className="eyebrow mb-8">Нам доверяют</p>
          <div className="grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-3 md:grid-cols-5">
            {CLIENT_LOGOS.map((logo) => (
              <p
                key={logo}
                className="font-display text-lg uppercase tracking-wide text-muted transition-colors hover:text-foreground"
              >
                {logo}
              </p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
