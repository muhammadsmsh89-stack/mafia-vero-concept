"use client";

import { Reveal } from "@/components/ui/Reveal";
import { STATS, TESTIMONIALS } from "@/lib/content";

export function SocialProof() {
  return (
    <section id="reviews" className="relative bg-background px-6 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-10 border-b border-border pb-20 sm:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="text-center sm:text-left">
              <p className="font-display text-5xl text-gold md:text-6xl">{s.value}</p>
              <p className="mt-3 text-xs uppercase tracking-[0.18em] text-muted">{s.label}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-20 max-w-2xl">
          <p className="eyebrow mb-6">Со слов наших клиентов</p>
          <h2 className="font-display text-4xl text-foreground sm:text-5xl">Настоящие отзывы</h2>
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name + i} delay={i * 0.06} className="flex flex-col justify-between bg-surface p-8">
              <div>
                <span className="font-display text-4xl text-gold/40">“</span>
                <p className="mt-2 text-base leading-relaxed text-foreground/90">{t.quote}</p>
              </div>
              <div className="mt-8 border-t border-border pt-4">
                <p className="text-base text-foreground">{t.name}</p>
                <p className="text-xs uppercase tracking-[0.12em] text-muted">{t.company}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
