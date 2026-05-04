import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Sphere, Float, Environment } from "@react-three/drei";
import { useRef, useEffect } from "react"; // ← أضفت useEffect هنا
import gsap from "gsap"; // ← أضفت gsap هنا
import * as THREE from "three";

function StatCard({ number, label, top, delay }: { number: string; label: string; top: number; delay: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!cardRef.current) return;
    gsap.fromTo(
      cardRef.current,
      { opacity: 0, x: 30, scale: 0.8 },
      { opacity: 1, x: 0, scale: 1, duration: 0.4, delay, ease: "easeOut" }
    );
  }, [delay]);

  return (
    <div
      ref={cardRef}
      className="absolute right-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl px-4 py-3 w-[70px] text-center z-20 opacity-0"
      style={{ top: `${top}%` }}
    >
      <div className="text-lg font-bold text-white/90">{number}</div>
      <div className="text-[8px] font-mono tracking-wider text-white/40 uppercase mt-1">
        {label}
      </div>
    </div>
  );
}

function OrbitRing({ radius, rotation, color, speed = 1 }: { radius: number; rotation: [number, number, number]; color: string; speed?: number }) {
  const ref = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.z = state.clock.elapsedTime * speed * 0.2;
    }
  });

  return (
    <group ref={ref} rotation={rotation}>
      <mesh>
        <torusGeometry args={[radius, 0.015, 16, 100]} />
        <meshBasicMaterial color={color} transparent opacity={0.25} />
      </mesh>
      {/* Orbital Dots */}
      {[0, 1, 2].map((i) => {
        const angle = (i / 3) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(angle) * radius, Math.sin(angle) * radius, 0]}>
            <sphereGeometry args={[0.04, 8, 8]} />
            <meshBasicMaterial color="#22d3ee" />
          </mesh>
        );
      })}
    </group>
  );
}

function AnimatedSphere() {
  return (
    <Float speed={1.5} rotationIntensity={0.8} floatIntensity={0.6}>
      <Sphere args={[1, 64, 64]} scale={1.3}>
        <MeshDistortMaterial
          color="#7c3aed"
          attach="material"
          distort={0.25}
          speed={1.5}
          roughness={0.1}
          metalness={0.95}
          emissive="#4c1d95"
          emissiveIntensity={0.15}
        />
      </Sphere>
    </Float>
  );
}

export default function HeroVisual() {
  return (
    <div className="w-full max-w-[400px] aspect-square relative flex items-center justify-center">
      {/* Stats Cards */}
      <StatCard number="3+" label="Years" top={10} delay={0.5} />
      <StatCard number="20+" label="Projects" top={42} delay={0.7} />
      <StatCard number="∞" label="Ideas" top={74} delay={0.9} />

      {/* 3D Sphere with Orbitals */}
      <div className="w-[260px] h-[260px] relative">
        <Canvas
          camera={{ position: [0, 0, 4.5], fov: 50 }}
          gl={{ 
            alpha: true, 
            antialias: true,
            preserveDrawingBuffer: true 
          }}
          className="w-full h-full"
        >
          <ambientLight intensity={0.5} />
          <directionalLight position={[2, 3, 2]} intensity={1.5} />
          <pointLight position={[-3, -2, -3]} color="#a855f7" intensity={0.8} />
          <pointLight position={[3, 2, 3]} color="#22d3ee" intensity={0.6} />

          <AnimatedSphere />
          <OrbitRing radius={2.0} rotation={[0, 0, 0]} color="#22d3ee" speed={1} />
          <OrbitRing radius={2.0} rotation={[Math.PI / 4, 0, 0]} color="#a855f7" speed={-0.7} />
          <OrbitRing radius={2.0} rotation={[-Math.PI / 4, 0, 0]} color="#22d3ee" speed={0.5} />

          <Environment preset="night" />
        </Canvas>
      </div>
    </div>
  );
}