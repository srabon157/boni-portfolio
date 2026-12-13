import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { HeritageSceneMode } from "../../data/portfolioData";

interface HeritageSculptureProps {
  mode: HeritageSceneMode;
  reducedMotion: boolean;
}

const HeritageSculpture: React.FC<HeritageSculptureProps> = ({
  mode,
  reducedMotion,
}) => {
  const rootRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const waveGroupRef = useRef<THREE.Group>(null);

  const ceramicGeometry = useMemo(() => {
    const pts = [
      new THREE.Vector2(0, -0.75),
      new THREE.Vector2(0.35, -0.73),
      new THREE.Vector2(0.55, -0.35),
      new THREE.Vector2(0.68, 0.08),
      new THREE.Vector2(0.42, 0.5),
      new THREE.Vector2(0.24, 0.7),
      new THREE.Vector2(0.32, 0.85),
      new THREE.Vector2(0.25, 0.85),
      new THREE.Vector2(0.18, 0.68),
      new THREE.Vector2(0, 0.64),
    ];
    return new THREE.LatheGeometry(pts, 40);
  }, []);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    if (rootRef.current) {
      rootRef.current.rotation.y += delta * 0.18;
      rootRef.current.position.y = Math.sin(t * 0.7) * 0.06;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.22;
    }
    if (waveGroupRef.current) {
      waveGroupRef.current.children.forEach((child, idx) => {
        child.position.y = Math.sin(t * 1.1 + idx * 0.8) * 0.05 + (idx - 1) * 0.22;
      });
    }
  });

  return (
    <group ref={rootRef}>
      {/* Mode 1: Archaeological Excavation — stepped stratigraphic layers */}
      {mode === "excavation" && (
        <group>
          <mesh position={[0, -0.68, 0]}>
            <boxGeometry args={[2.35, 0.22, 2.35]} />
            <meshStandardMaterial color="#5E4633" roughness={0.85} metalness={0.06} />
          </mesh>
          <mesh position={[0.08, -0.38, -0.05]}>
            <boxGeometry args={[1.9, 0.22, 1.9]} />
            <meshStandardMaterial color="#8A6141" roughness={0.82} metalness={0.08} />
          </mesh>
          <mesh position={[-0.05, -0.08, 0.06]}>
            <boxGeometry args={[1.45, 0.22, 1.45]} />
            <meshStandardMaterial color="#BA8D63" roughness={0.76} metalness={0.12} />
          </mesh>
          <mesh position={[0, 0.24, 0]}>
            <boxGeometry args={[0.92, 0.26, 0.92]} />
            <meshStandardMaterial color="#E5D9C7" roughness={0.7} metalness={0.1} />
          </mesh>
          <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.56, 0]}>
            <torusGeometry args={[1.25, 0.02, 12, 64]} />
            <meshStandardMaterial color="#B48356" roughness={0.35} metalness={0.65} />
          </mesh>
        </group>
      )}

      {/* Mode 2: Historical Architecture — fluted colonnade & terracotta arch */}
      {mode === "architecture" && (
        <group>
          <mesh position={[0, -0.82, 0]}>
            <boxGeometry args={[2.5, 0.16, 1.3]} />
            <meshStandardMaterial color="#CFC2AE" roughness={0.85} metalness={0.05} />
          </mesh>
          {[-0.85, -0.28, 0.28, 0.85].map((x) => (
            <mesh key={x} position={[x, -0.04, 0]}>
              <cylinderGeometry args={[0.12, 0.14, 1.4, 16]} />
              <meshStandardMaterial color="#EAE1D3" roughness={0.78} metalness={0.08} />
            </mesh>
          ))}
          <mesh position={[0, 0.74, 0]}>
            <boxGeometry args={[2.25, 0.18, 0.62]} />
            <meshStandardMaterial color="#9B6B43" roughness={0.65} metalness={0.18} />
          </mesh>
          <mesh position={[0, 0.12, 0.36]}>
            <torusGeometry args={[0.62, 0.075, 16, 48, Math.PI]} />
            <meshStandardMaterial color="#B48356" roughness={0.5} metalness={0.32} />
          </mesh>
        </group>
      )}

      {/* Mode 3: Cultural Heritage — sculpted ceramic form & meridian ring */}
      {mode === "heritage" && (
        <group>
          <mesh position={[0, -0.9, 0]}>
            <cylinderGeometry args={[1.05, 1.15, 0.16, 36]} />
            <meshStandardMaterial color="#DFD3C1" roughness={0.82} metalness={0.08} />
          </mesh>
          <mesh geometry={ceramicGeometry} position={[0, 0, 0]}>
            <meshStandardMaterial color="#9B6B43" roughness={0.52} metalness={0.22} />
          </mesh>
          <mesh ref={ringRef} rotation={[1.05, 0.3, 0]}>
            <torusGeometry args={[1.28, 0.018, 12, 64]} />
            <meshStandardMaterial color="#C89F72" roughness={0.32} metalness={0.68} />
          </mesh>
        </group>
      )}

      {/* Mode 4: Environmental Conservation — organic terraces & sage stone */}
      {mode === "conservation" && (
        <group>
          <mesh position={[0, -0.58, 0]} rotation={[0, 0.4, 0]}>
            <cylinderGeometry args={[1.45, 1.6, 0.24, 8]} />
            <meshStandardMaterial color="#4A5E54" roughness={0.78} metalness={0.1} />
          </mesh>
          <mesh position={[0, -0.26, 0]} rotation={[0, 0.8, 0]}>
            <cylinderGeometry args={[1.1, 1.25, 0.24, 8]} />
            <meshStandardMaterial color="#687D70" roughness={0.72} metalness={0.12} />
          </mesh>
          <mesh position={[0, 0.08, 0]} rotation={[0, 1.2, 0]}>
            <cylinderGeometry args={[0.72, 0.85, 0.24, 8]} />
            <meshStandardMaterial color="#B48356" roughness={0.62} metalness={0.18} />
          </mesh>
          <mesh position={[0, 0.65, 0]}>
            <icosahedronGeometry args={[0.38, 1]} />
            <meshStandardMaterial color="#E6DDD0" roughness={0.55} metalness={0.2} />
          </mesh>
        </group>
      )}

      {/* Mode 5: Maritime Archaeology — bathymetric rings & compass form */}
      {mode === "maritime" && (
        <group>
          <group ref={waveGroupRef}>
            {[0, 1, 2].map((idx) => (
              <mesh
                key={idx}
                position={[0, (idx - 1) * 0.22, 0]}
                rotation={[Math.PI / 2, 0, idx * 0.4]}
              >
                <torusGeometry args={[1.3 - idx * 0.28, 0.032, 16, 56]} />
                <meshStandardMaterial
                  color={idx === 1 ? "#B48356" : "#38505A"}
                  roughness={0.45}
                  metalness={0.45}
                />
              </mesh>
            ))}
          </group>
          <mesh position={[0, 0.35, 0]} rotation={[0.4, 0.6, 0]}>
            <octahedronGeometry args={[0.34, 0]} />
            <meshStandardMaterial color="#D6AD7E" roughness={0.38} metalness={0.52} />
          </mesh>
          <mesh ref={ringRef} rotation={[1.25, -0.35, 0]}>
            <torusGeometry args={[1.55, 0.014, 12, 64]} />
            <meshStandardMaterial color="#7BA2AE" roughness={0.35} metalness={0.55} />
          </mesh>
        </group>
      )}
    </group>
  );
};

interface HeritageScene3DProps {
  mode: HeritageSceneMode;
  reducedMotion?: boolean;
}

const HeritageScene3D: React.FC<HeritageScene3DProps> = ({
  mode,
  reducedMotion = false,
}) => {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.85, 4.3], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.75} color="#FFF8EE" />
      <directionalLight position={[4, 5, 4]} intensity={1.35} color="#FFF0DB" />
      <directionalLight position={[-4, -2, -3]} intensity={0.45} color="#6D949E" />
      <HeritageSculpture mode={mode} reducedMotion={reducedMotion} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.06}
        autoRotate={false}
      />
    </Canvas>
  );
};

export default HeritageScene3D;
