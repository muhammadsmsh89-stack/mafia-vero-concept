"use client";

import { Environment, Lightformer } from "@react-three/drei";

/**
 * Procedural studio lighting rig — built entirely from primitives, so it
 * never fetches an external HDRI file. `Environment preset="..."` downloads
 * an HDR image from a remote CDN on first use; if that request is slow or
 * blocked, it never resolves, and since it shares a Suspense boundary with
 * the chip mesh, the chip would simply never appear. This rig gives the
 * same reflective, premium look with zero network dependency.
 */
export function ChipEnvironment({ intensity = 0.8 }: { intensity?: number }) {
  return (
    <Environment resolution={128} environmentIntensity={intensity}>
      <Lightformer intensity={3.2} color="#f3efe8" position={[0, 4, 2]} scale={[6, 2, 1]} />
      <Lightformer intensity={2} color="#c9a15a" position={[-5, 0, 3]} scale={[4, 4, 1]} />
      <Lightformer intensity={1.4} color="#7a5a2c" position={[5, -1, 3]} scale={[4, 4, 1]} />
      <Lightformer intensity={0.9} color="#f3efe8" position={[0, -3, -4]} scale={[8, 4, 1]} />
    </Environment>
  );
}
