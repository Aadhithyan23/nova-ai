"use client";

import React from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

import FloatingOrb from "./FloatingOrb";

const HeroScene = () => {
  return (
    <div className="w-full h-[300px] sm:h-[400px] lg:h-[500px]">

      <Canvas camera={{ position: [0, 0, 5] }}>

        {/* ---- Lights ---- */}
        <ambientLight intensity={1.5} />

        <directionalLight
          position={[2, 2, 5]}
          intensity={2}
        />

        {/* ---- 3D Object ---- */}
        <FloatingOrb />

        {/* ---- Mouse Interaction ---- */}
        <OrbitControls
          enableZoom={false}
          autoRotate
          autoRotateSpeed={1.5}
        />

      </Canvas>

    </div>
  );
};

export default HeroScene;