"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { BRAND, EVENT_TYPES } from "@/lib/content";

const inputClasses =
  "w-full border-b border-border bg-transparent py-3 text-foreground placeholder:text-muted focus:border-gold focus:outline-none";

export function Booking() {
  const [submitted, setSubmitted] = useState(false);

  // Demo-only handler: this concept has no backend, so it simply confirms
  // the request client-side. Wire this to your booking API / CRM webhook
  // when connecting the real site.
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="booking" className="relative border-y border-border bg-surface px-6 py-28 md:px-10 md:py-36">
      <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Reveal>
            <p className="eyebrow mb-6">Booking Experience</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display text-4xl leading-[1.05] text-foreground sm:text-5xl md:text-6xl">
              Book your <span className="text-gold italic">experience</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-8 max-w-md text-base leading-relaxed text-silver">
              Оставьте заявку — мы подберём формат, ведущего и локацию под
              ваше событие и свяжемся с вами в ближайшее время.
            </p>
          </Reveal>
          <Reveal delay={0.24} className="mt-10 space-y-3 text-sm text-muted">
            <p>
              Или позвоните: <a href={BRAND.phoneHref} className="text-gold">{BRAND.phone}</a>
            </p>
            <p>{BRAND.city}, Беларусь</p>
          </Reveal>
        </div>

        <div className="relative">
          {/* Plain conditional (not AnimatePresence-gated) — the success
              state must always replace the form the instant it submits,
              even if the tab is backgrounded and rAF-driven exit
              animations stall. Only the entrance gets a fade. */}
          {submitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex h-full min-h-[380px] flex-col items-center justify-center rounded-sm border border-gold-soft bg-background/50 p-10 text-center"
            >
              <p className="font-display text-3xl text-gold">Заявка принята</p>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-silver">
                Мы свяжемся с вами в ближайшее время, чтобы обсудить детали
                вашей ночи.
              </p>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onSubmit={handleSubmit}
              className="grid gap-8 sm:grid-cols-2"
            >
              <label className="sm:col-span-1">
                <span className="mb-2 block text-xs uppercase tracking-[0.16em] text-muted">Имя</span>
                <input required name="name" type="text" placeholder="Ваше имя" className={inputClasses} />
              </label>

              <label className="sm:col-span-1">
                <span className="mb-2 block text-xs uppercase tracking-[0.16em] text-muted">Телефон</span>
                <input required name="phone" type="tel" placeholder="+375 __ ___ __ __" className={inputClasses} />
              </label>

              <label className="sm:col-span-1">
                <span className="mb-2 block text-xs uppercase tracking-[0.16em] text-muted">Тип мероприятия</span>
                <select name="eventType" defaultValue={EVENT_TYPES[0]} className={inputClasses}>
                  {EVENT_TYPES.map((type) => (
                    <option key={type} value={type} className="bg-surface">
                      {type}
                    </option>
                  ))}
                </select>
              </label>

              <label className="sm:col-span-1">
                <span className="mb-2 block text-xs uppercase tracking-[0.16em] text-muted">Количество гостей</span>
                <input name="guests" type="number" min={1} placeholder="Например, 20" className={inputClasses} />
              </label>

              <label className="sm:col-span-1">
                <span className="mb-2 block text-xs uppercase tracking-[0.16em] text-muted">Дата</span>
                <input name="date" type="date" className={inputClasses} />
              </label>

              <label className="sm:col-span-1">
                <span className="mb-2 block text-xs uppercase tracking-[0.16em] text-muted">Комментарий</span>
                <input name="comment" type="text" placeholder="Пожелания к вечеру" className={inputClasses} />
              </label>

              <div className="sm:col-span-2">
                <MagneticButton type="submit" cursorLabel="Отправить" className="w-full sm:w-auto">
                  Создать мою ночь
                </MagneticButton>
              </div>
            </motion.form>
          )}
        </div>
      </div>
    </section>
  );
}
