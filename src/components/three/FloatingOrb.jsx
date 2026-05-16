"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";

const FloatingOrb = () => {

  const meshRef = useRef();

  useFrame((state) => {

    meshRef.current.rotation.y += 0.005;

    meshRef.current.position.y =
      Math.sin(state.clock.elapsedTime) * 0.3;

  });

 return (
  <group ref={meshRef}>

    {/* --- Main Glass Orb ----*/}
    <mesh>

      <sphereGeometry args={[1.5, 64, 64]} />

      <meshPhysicalMaterial
        color="#60a5fa"
        emissive="#2563eb"
        emissiveIntensity={0.5}
        roughness={0}
        metalness={0.2}
        transmission={1}
        thickness={1.5}
        transparent
        opacity={0.9}
      />

    </mesh>

    {/* ---- Wireframe Ring ---- */}
    <mesh>

      <sphereGeometry args={[1.7, 32, 32]} />

      <meshBasicMaterial
        color="#93c5fd"
        wireframe
        transparent
        opacity={0.15}
      />

    </mesh>

  </group>
);
};

export default FloatingOrb;