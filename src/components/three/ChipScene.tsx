"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import { ChipMesh } from "./ChipMesh";
import { ChipEnvironment } from "./ChipEnvironment";

export function ChipScene({ spin = 0.16 }: { spin?: number }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0.4, 3.4], fov: 34 }}
    >
      <ambientLight intensity={0.4} />
      <spotLight position={[3, 4, 4]} angle={0.35} intensity={2} penumbra={0.6} color="#f3efe8" />
      <spotLight position={[-4, -1, 2]} angle={0.5} intensity={1} color="#c9a15a" />
      <ChipEnvironment intensity={0.6} />
      <Suspense fallback={null}>
        <ChipMesh followPointer spin={spin} />
        <ContactShadows position={[0, -0.62, 0]} opacity={0.5} scale={4} blur={2.4} far={1.4} resolution={256} />
      </Suspense>
    </Canvas>
  );
}
