"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Tracks whether an element has ever entered the viewport (with a margin),
 * so heavy content (WebGL canvases) can defer mounting until it's actually
 * about to be seen — but, once shown, stays mounted. Unmounting on every
 * scroll-out and remounting on scroll-in would tear down and recreate a
 * WebGL context (and recompile shaders) each time, which is what caused
 * stutter/hangs when scrolling the page back and forth.
 */
export function useInView<T extends HTMLElement>(rootMargin = "40% 0px") {
  const ref = useRef<T>(null);
  const [everInView, setEverInView] = useState(false);

  useEffect(() => {
    if (everInView) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setEverInView(true);
          observer.disconnect();
        }
      },
      { rootMargin, threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin, everInView]);

  return { ref, everInView };
}
