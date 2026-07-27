"use client";

import type { ReactNode } from "react";
import { SmoothScrollProvider } from "@/lib/smooth-scroll-provider";
import { CustomCursor } from "./CustomCursor";
import { Preloader } from "./Preloader";
import { MobileCta } from "./MobileCta";
import { Navbar } from "./Navbar";

export function ClientShell({ children }: { children: ReactNode }) {
  return (
    <SmoothScrollProvider>
      <Preloader />
      <CustomCursor />
      <Navbar />
      {children}
      <MobileCta />
    </SmoothScrollProvider>
  );
}
