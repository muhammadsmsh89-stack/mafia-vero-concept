import { BRAND } from "@/lib/content";

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-background px-6 pb-10 pt-20 md:px-10">
      <div className="mx-auto grid max-w-[1600px] gap-14 md:grid-cols-4">
        <div>
          <p className="font-display text-2xl tracking-[0.1em]">
            MAFIA <span className="text-gold">VERO</span>
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            Клуб премиальных ивентов с игрой «Мафия». Минск и весь мир, с {BRAND.foundedYear} года.
          </p>
        </div>

        <div>
          <p className="eyebrow mb-5">Навигация</p>
          <ul className="space-y-3 text-sm text-silver">
            <li><a href="#story" className="hover:text-gold">Философия</a></li>
            <li><a href="#experience" className="hover:text-gold">Experience</a></li>
            <li><a href="#events" className="hover:text-gold">События</a></li>
            <li><a href="#gallery" className="hover:text-gold">Галерея</a></li>
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-5">Мероприятия</p>
          <ul className="space-y-3 text-sm text-silver">
            <li><a href="#corporate" className="hover:text-gold">Корпоративам</a></li>
            <li><a href="#private" className="hover:text-gold">Приватные события</a></li>
            <li><a href="#booking" className="hover:text-gold">Забронировать</a></li>
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-5">Контакты</p>
          <ul className="space-y-3 text-sm text-silver">
            <li><a href={BRAND.phoneHref} className="hover:text-gold">{BRAND.phone}</a></li>
            <li><a href={BRAND.instagramHref} target="_blank" rel="noreferrer" className="hover:text-gold">{BRAND.instagram}</a></li>
            <li>{BRAND.city}, Беларусь</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-16 flex max-w-[1600px] flex-col items-center justify-between gap-4 border-t border-border pt-8 text-xs text-muted md:flex-row">
        <p>© {new Date().getFullYear()} Mafia Vero. Все права защищены.</p>
        <p>Digital redesign concept — presentation only.</p>
      </div>
    </footer>
  );
}
