"use client";

import { Reveal } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { BRAND } from "@/lib/content";

// Placeholder tiles stand in for a live Instagram feed. Swap this array for
// posts fetched from the Instagram Graph API (or a service like Behold /
// SnapWidget) — each tile already carries the shape { id, caption } the
// real feed would provide.
const PLACEHOLDER_POSTS = Array.from({ length: 6 }, (_, i) => ({
  id: i,
  caption: "Mafia Vero night",
}));

export function InstagramSection() {
  return (
    <section className="relative bg-background px-6 py-28 md:px-10 md:py-36">
      <Reveal className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="eyebrow mb-6">Follow The Experience</p>
          <h2 className="font-display text-4xl text-foreground sm:text-5xl md:text-6xl">
            {BRAND.instagram}
          </h2>
        </div>
        <MagneticButton href={BRAND.instagramHref} variant="outline" cursorLabel="Открыть">
          Открыть Instagram
        </MagneticButton>
      </Reveal>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6 md:gap-4">
        {PLACEHOLDER_POSTS.map((post, i) => (
          <Reveal
            key={post.id}
            delay={i * 0.05}
            className="group relative aspect-square overflow-hidden rounded-sm border border-border"
          >
            <a href={BRAND.instagramHref} target="_blank" rel="noreferrer" data-cursor="Instagram" className="block h-full w-full">
              <div
                className="h-full w-full transition-transform duration-700 group-hover:scale-110"
                style={{
                  background: `radial-gradient(80% 80% at ${20 + i * 12}% ${30 + (i % 3) * 20}%, rgba(185,146,90,0.28), transparent 60%), #0d0b09`,
                }}
              />
              <div className="bg-noise absolute inset-0 opacity-40" />
              <div className="absolute inset-0 flex items-center justify-center bg-background/0 text-gold opacity-0 transition-opacity duration-300 group-hover:bg-background/40 group-hover:opacity-100">
                ♠
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
