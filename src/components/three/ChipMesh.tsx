"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { generateChipEdgeTexture, generateChipFaceTexture } from "./chipTexture";

export function ChipMesh({
  followPointer = false,
  spin = 0.18,
}: {
  followPointer?: boolean;
  spin?: number;
}) {
  const group = useRef<THREE.Group>(null);

  const front = useMemo(() => generateChipFaceTexture("front"), []);
  const back = useMemo(() => generateChipFaceTexture("back"), []);
  const edge = useMemo(() => generateChipEdgeTexture(), []);

  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * spin;

    if (followPointer) {
      const targetX = state.pointer.y * 0.35 + 0.15;
      const targetZ = -state.pointer.x * 0.25;
      group.current.rotation.x += (targetX - group.current.rotation.x) * 0.05;
      group.current.rotation.z += (targetZ - group.current.rotation.z) * 0.05;
    }
  });

  return (
    <group ref={group} rotation={[0.15, 0, 0]}>
      <mesh castShadow receiveShadow rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[1, 1, 0.16, 72, 1, false]} />
        <meshStandardMaterial map={edge} metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.081, 0]} rotation={[-Math.PI / 2, 0, 0]} castShadow>
        <circleGeometry args={[0.98, 72]} />
        <meshPhysicalMaterial map={front} metalness={0.7} roughness={0.32} clearcoat={0.6} clearcoatRoughness={0.25} />
      </mesh>
      <mesh position={[0, -0.081, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <circleGeometry args={[0.98, 72]} />
        <meshPhysicalMaterial map={back} metalness={0.7} roughness={0.32} clearcoat={0.6} clearcoatRoughness={0.25} />
      </mesh>
    </group>
  );
}
