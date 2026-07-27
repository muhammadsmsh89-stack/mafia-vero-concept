"use client";

import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { PHOTOS } from "@/lib/content";

const STANZA = [
  "Это не игра.",
  "Это люди, которых ты встретишь впервые.",
  "Это эмоции, которые невозможно повторить.",
  "Это вечер, о котором будут говорить завтра.",
  "Это Mafia Vero.",
];

const RECORDS = [
  "4 игровых стола — одновременно, в один вечер",
  "Вечеринки на 500+ гостей",
  "Гимн клуба открывал чемпионат мира по мафии, 2015",
  "Выступление на фестивале «Казантип»",
  "20 семей, рождённых во время встреч в клубе",
];

export function BrandStory() {
  return (
    <section className="relative border-y border-border bg-surface px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto grid max-w-[1500px] gap-16 lg:grid-cols-2 lg:gap-24">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <p className="eyebrow mb-8">Философия</p>
          </Reveal>
          <div className="space-y-3 font-display text-3xl italic leading-tight text-foreground sm:text-4xl md:text-5xl">
            {STANZA.map((line, i) => (
              <Reveal key={line} delay={i * 0.08}>
                <p className={i === STANZA.length - 1 ? "text-gold not-italic" : ""}>{line}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3} className="relative mt-10 h-[260px] overflow-hidden rounded-sm border border-border sm:h-[340px]">
            <Image src={PHOTOS.brandStory.src} alt={PHOTOS.brandStory.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
          </Reveal>
        </div>

        <div>
          <Reveal>
            <p className="eyebrow mb-6">История основателя</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-lg leading-relaxed text-silver md:text-xl">
              «Когда я зарождал движение мафии в 2011 году, мафия была
              обычной настолкой. Стояла цель создать игру, которая затянет и
              меня самого. Примера в организации, рекламе, атрибутике взять
              было не с кого — и я креативил».
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 text-sm leading-relaxed text-muted">
              — Сергей Искандер, основатель Mafia Vero
            </p>
          </Reveal>

          <div className="mt-14 space-y-5 border-t border-border pt-10">
            {RECORDS.map((record, i) => (
              <Reveal key={record} delay={i * 0.06}>
                <div className="flex items-start gap-4">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                  <p className="text-sm text-foreground/90 md:text-base">{record}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
