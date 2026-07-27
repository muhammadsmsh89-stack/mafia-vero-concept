"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, OrbitControls } from "@react-three/drei";
import { ChipMesh } from "./ChipMesh";
import { ChipEnvironment } from "./ChipEnvironment";

export function ChipViewer() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0.5, 3.6], fov: 32 }}
    >
      <ambientLight intensity={0.45} />
      <spotLight position={[3, 4, 4]} angle={0.35} intensity={2.2} penumbra={0.6} color="#f3efe8" />
      <spotLight position={[-4, -1, 2]} angle={0.5} intensity={1.1} color="#c9a15a" />
      <ChipEnvironment intensity={0.7} />
      <Suspense fallback={null}>
        <ChipMesh followPointer={false} spin={0.05} />
        <ContactShadows position={[0, -0.62, 0]} opacity={0.5} scale={4} blur={2.4} far={1.4} resolution={256} />
      </Suspense>
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 1.7}
        autoRotate
        autoRotateSpeed={0.7}
        enableDamping
        dampingFactor={0.08}
      />
    </Canvas>
  );
}
