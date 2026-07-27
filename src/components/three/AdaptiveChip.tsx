"use client";

import { lazy, Suspense } from "react";
import { useIsLowPower } from "@/lib/use-media-query";
import { useInView } from "@/lib/use-in-view";
import { ChipFallback } from "./ChipFallback";

// three.js / React Three Fiber / drei are only fetched when a real 3D scene
// is about to render — mobile (which always uses ChipFallback) never pays
// for this bundle.
const ChipScene = lazy(() => import("./ChipScene").then((m) => ({ default: m.ChipScene })));
const ChipViewer = lazy(() => import("./ChipViewer").then((m) => ({ default: m.ChipViewer })));

export function AdaptiveChip({ mode = "scene", spin = 0.16 }: { mode?: "scene" | "viewer"; spin?: number }) {
  const lowPower = useIsLowPower();
  const { ref, everInView } = useInView<HTMLDivElement>();

  if (lowPower || !everInView) {
    return (
      <div ref={ref} className="h-full w-full">
        <ChipFallback />
      </div>
    );
  }

  return (
    <div ref={ref} className="h-full w-full">
      <Suspense fallback={<ChipFallback />}>
        {mode === "viewer" ? <ChipViewer /> : <ChipScene spin={spin} />}
      </Suspense>
    </div>
  );
}
