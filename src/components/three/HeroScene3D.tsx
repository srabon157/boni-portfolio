import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface SculpturalGroupProps {
  reducedMotion: boolean;
}

const ArchaeologicalSculpture: React.FC<SculpturalGroupProps> = ({ reducedMotion }) => {
  const clusterRef = useRef<THREE.Group>(null);
  const ringOuterRef = useRef<THREE.Mesh>(null);
  const ringInnerRef = useRef<THREE.Mesh>(null);
  const vesselRef = useRef<THREE.Mesh>(null);
  const dustRef = useRef<THREE.Points>(null);

  // Subtle lathe silhouette inspired by classical ceramic profiles
  const vesselGeometry = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, -0.78),
      new THREE.Vector2(0.32, -0.76),
      new THREE.Vector2(0.46, -0.45),
      new THREE.Vector2(0.62, -0.05),
      new THREE.Vector2(0.55, 0.36),
      new THREE.Vector2(0.28, 0.62),
      new THREE.Vector2(0.35, 0.78),
      new THREE.Vector2(0.29, 0.78),
      new THREE.Vector2(0.22, 0.6),
      new THREE.Vector2(0.0, 0.56),
    ];
    return new THREE.LatheGeometry(pts, 36);
  }, []);

  // Subtle ambient archival dust particles
  const dustPositions = useMemo(() => {
    const count = 85;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.sin(i * 12.7) * 0.5 + (i % 7) / 14 - 0.25) * 9;
      arr[i * 3 + 1] = ((i * 0.37) % 5.5) - 2.75;
      arr[i * 3 + 2] = (Math.cos(i * 5.3) * 0.5) * 5 - 1.5;
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    const targetX = state.pointer.y * 0.14;
    const targetY = state.pointer.x * 0.22;

    if (clusterRef.current) {
      clusterRef.current.rotation.x = THREE.MathUtils.lerp(
        clusterRef.current.rotation.x,
        targetX,
        0.045
      );
      clusterRef.current.rotation.y = THREE.MathUtils.lerp(
        clusterRef.current.rotation.y,
        targetY + Math.sin(t * 0.18) * 0.12,
        0.045
      );
      clusterRef.current.position.y = Math.sin(t * 0.55) * 0.09;
    }

    if (ringOuterRef.current) {
      ringOuterRef.current.rotation.z += delta * 0.08;
    }
    if (ringInnerRef.current) {
      ringInnerRef.current.rotation.z -= delta * 0.11;
    }
    if (vesselRef.current) {
      vesselRef.current.rotation.y += delta * 0.12;
    }
    if (dustRef.current) {
      dustRef.current.rotation.y = t * 0.025;
    }
  });

  return (
    <group position={[1.45, 0.05, -0.4]}>
      <group ref={clusterRef}>
        {/* Stepped archaeological plinth strata */}
        <mesh position={[0, -1.28, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[1.62, 1.72, 0.12, 40]} />
          <meshStandardMaterial color="#DFD4C2" roughness={0.86} metalness={0.05} />
        </mesh>
        <mesh position={[0, -1.14, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[1.25, 1.32, 0.12, 40]} />
          <meshStandardMaterial color="#CFC0AA" roughness={0.82} metalness={0.08} />
        </mesh>

        {/* Minimal sculptural ceramic form */}
        <mesh ref={vesselRef} geometry={vesselGeometry} position={[0, -0.18, 0]} castShadow>
          <meshStandardMaterial
            color="#A47047"
            roughness={0.58}
            metalness={0.18}
          />
        </mesh>

        {/* Fluted architectural column fragment offset behind */}
        <mesh position={[-1.45, -0.25, -1.0]} rotation={[0.08, 0.25, -0.06]}>
          <cylinderGeometry args={[0.24, 0.27, 1.9, 14]} />
          <meshStandardMaterial color="#E6DDD0" roughness={0.82} metalness={0.06} />
        </mesh>

        {/* Architectural arch half-ring */}
        <mesh position={[1.15, 0.45, -0.85]} rotation={[0.2, -0.45, 0.12]}>
          <torusGeometry args={[0.78, 0.055, 16, 48, Math.PI]} />
          <meshStandardMaterial color="#8F6340" roughness={0.5} metalness={0.35} />
        </mesh>

        {/* Concentric bronze datum orbital rings */}
        <mesh ref={ringOuterRef} rotation={[1.18, 0.35, 0]}>
          <torusGeometry args={[1.82, 0.015, 12, 72]} />
          <meshStandardMaterial color="#B48356" roughness={0.35} metalness={0.65} />
        </mesh>

        <mesh ref={ringInnerRef} rotation={[-0.95, 0.48, 0.3]}>
          <torusGeometry args={[1.38, 0.012, 12, 64]} />
          <meshStandardMaterial color="#4A5E54" roughness={0.45} metalness={0.45} />
        </mesh>

        {/* Minimal floating polyhedral stone shard */}
        <mesh position={[-1.08, 0.92, 0.35]} rotation={[0.5, 0.8, 0.2]}>
          <octahedronGeometry args={[0.22, 0]} />
          <meshStandardMaterial color="#C89F72" roughness={0.48} metalness={0.28} />
        </mesh>
      </group>

      {/* Atmospheric mineral dust particles */}
      <points ref={dustRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={dustPositions.length / 3}
            array={dustPositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.032}
          color="#9B6B43"
          transparent
          opacity={0.42}
          sizeAttenuation
        />
      </points>
    </group>
  );
};

interface HeroScene3DProps {
  reducedMotion?: boolean;
}

const HeroScene3D: React.FC<HeroScene3DProps> = ({ reducedMotion = false }) => {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.2, 5.4], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.78} color="#FFF8EE" />
      <directionalLight position={[4.5, 6, 4]} intensity={1.35} color="#FFF3E0" />
      <directionalLight position={[-4, -2, 2]} intensity={0.45} color="#7DA093" />
      <pointLight position={[2.2, 1.6, 2.5]} intensity={0.8} color="#D8A774" />
      <ArchaeologicalSculpture reducedMotion={reducedMotion} />
    </Canvas>
  );
};

export default HeroScene3D;
