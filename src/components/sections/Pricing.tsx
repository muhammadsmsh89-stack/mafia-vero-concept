"use client";

import { Reveal } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { PACKAGES, PACKAGE_ADDONS } from "@/lib/content";

export function Pricing() {
  return (
    <section id="pricing" className="relative bg-background px-6 py-28 md:px-10 md:py-36">
      <Reveal className="mx-auto mb-16 max-w-2xl text-center">
        <p className="eyebrow mb-6 justify-center">Пакеты и цены</p>
        <h2 className="font-display text-4xl text-foreground sm:text-5xl md:text-6xl">
          Выберите удобный формат
        </h2>
        <p className="mt-6 text-base leading-relaxed text-silver">
          Три готовых пакета — или полностью индивидуальный сценарий под ваш
          бюджет и повод.
        </p>
      </Reveal>

      <div className="mx-auto grid max-w-[1300px] gap-6 md:grid-cols-3">
        {PACKAGES.map((pkg, i) => (
          <Reveal
            key={pkg.id}
            delay={i * 0.08}
            className={`relative flex flex-col rounded-sm border p-8 ${
              pkg.highlight ? "border-gold bg-surface md:-translate-y-4" : "border-border bg-surface/60"
            }`}
          >
            {pkg.highlight && (
              <span className="absolute -top-3 left-8 rounded-full bg-gold px-3 py-1 text-[0.6rem] uppercase tracking-[0.18em] text-[#0d0c0b]">
                Популярный выбор
              </span>
            )}
            <p className="font-display text-2xl text-foreground">{pkg.name}</p>
            <p className="mt-3">
              {pkg.priceNote && <span className="text-sm text-muted">{pkg.priceNote} </span>}
              <span className="font-display text-3xl text-gold">{pkg.price}</span>
            </p>
            <ul className="mt-8 flex-1 space-y-3">
              {pkg.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm text-foreground/90">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold" />
                  {f}
                </li>
              ))}
            </ul>
            <MagneticButton
              href="#booking"
              variant={pkg.highlight ? "solid" : "outline"}
              cursorLabel="Заявка"
              className="mt-8 w-full"
            >
              Выбрать {pkg.name}
            </MagneticButton>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.2} className="mx-auto mt-16 max-w-[1300px] border-t border-border pt-10">
        <p className="eyebrow mb-6">Чем можно дополнить мероприятие</p>
        <div className="flex flex-wrap gap-3">
          {PACKAGE_ADDONS.map((addon) => (
            <span
              key={addon}
              className="rounded-full border border-border-strong px-4 py-2 text-xs text-silver"
            >
              {addon}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
