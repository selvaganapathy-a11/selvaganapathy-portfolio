"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Icosahedron } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function Orb() {
  const mesh = useRef<THREE.Mesh>(null);
  const group = useRef<THREE.Group>(null);

  useFrame(({ pointer }, delta) => {
    if (mesh.current) {
      mesh.current.rotation.y += delta * 0.11;
      mesh.current.rotation.x += delta * 0.07;
    }
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, pointer.x * 0.22, 3, delta);
      group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -pointer.y * 0.18, 3, delta);
    }
  });

  return (
    <group ref={group}>
      <Float speed={1.15} rotationIntensity={0.28} floatIntensity={0.35}>
        <mesh ref={mesh}>
          <icosahedronGeometry args={[1.5, 4]} />
          <MeshDistortMaterial color="#9b83ff" roughness={0.2} metalness={0.72} distort={0.26} speed={1.25} transparent opacity={0.78} wireframe />
        </mesh>
        <Icosahedron args={[1.03, 1]}>
          <meshStandardMaterial color="#75e8ed" metalness={0.75} roughness={0.25} wireframe transparent opacity={0.72} />
        </Icosahedron>
      </Float>
    </group>
  );
}

export default function Scene() {
  return (
    <div className="scene-wrap" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 4.8], fov: 43 }}
        dpr={[1, 1.25]}
        frameloop="always"
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      >
        <ambientLight intensity={1.05} />
        <pointLight position={[3, 3, 4]} intensity={18} color="#9b83ff" />
        <pointLight position={[-3, -2, 2]} intensity={11} color="#5be3e7" />
        <Orb />
      </Canvas>
    </div>
  );
}
