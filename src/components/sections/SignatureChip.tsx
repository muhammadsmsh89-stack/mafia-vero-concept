"use client";

import { Reveal } from "@/components/ui/Reveal";
import { AdaptiveChip } from "@/components/three/AdaptiveChip";

export function SignatureChip() {
  return (
    <section className="relative overflow-hidden bg-background px-6 py-28 md:px-10 md:py-36">
      <div className="bg-noise pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto grid max-w-[1500px] items-center gap-16 lg:grid-cols-2">
        <div className="order-2 h-[340px] sm:h-[420px] lg:order-1 lg:h-[560px]">
          <AdaptiveChip mode="viewer" />
        </div>
        <div className="order-1 lg:order-2">
          <Reveal>
            <p className="eyebrow mb-6">Знак клуба</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-4xl leading-[1.05] text-foreground sm:text-5xl md:text-6xl">
              The Mafia Vero <span className="text-gold italic">chip</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-md text-base leading-relaxed text-silver">
              Каждая игра держится на балансе доверия и блефа — как эта
              монета на ребре. Вращайте её взглядом: она реагирует на
              движение курсора и свет так же, как участник за столом
              реагирует на каждый ваш ход.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <p className="mt-6 text-xs uppercase tracking-[0.2em] text-muted">
              Потяните, чтобы повернуть → работает и как самостоятельный merch-объект
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
