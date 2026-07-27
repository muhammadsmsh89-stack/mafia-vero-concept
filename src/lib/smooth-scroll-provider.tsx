"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import { useIsLowPower } from "./use-media-query";

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const isLowPower = useIsLowPower();

  useEffect(() => {
    if (isLowPower) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
    });

    let frameId: number;
    function raf(time: number) {
      lenis.raf(time);
      frameId = requestAnimationFrame(raf);
    }
    frameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frameId);
      lenis.destroy();
    };
  }, [isLowPower]);

  return <>{children}</>;
}
