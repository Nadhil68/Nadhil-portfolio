import { useRef, useState, useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerformanceMonitor } from '@react-three/drei';

function ArtifactScene({ perfFactor }: { perfFactor: number }) {
  const rootRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const cageRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const cardsRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  // Mouse & Scroll state for parallax and transitions
  const mouse = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const scrollRef = useRef(0);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      mouse.current.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      scrollRef.current = window.scrollY;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Responsive particle density based on performance monitor factor
  const particleCount = useMemo(() => {
    return Math.floor(120 + 160 * perfFactor);
  }, [perfFactor]);

  const particlePositions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      const radius = 2.2 + Math.random() * 3.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      pos[i] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i + 1] = radius * Math.sin(phi) * Math.sin(theta);
      pos[i + 2] = radius * Math.cos(phi);
    }
    return pos;
  }, [particleCount]);

  useFrame((state, delta) => {
    const elapsed = state.clock.getElapsedTime();

    // Smooth lerp mouse parallax
    mouse.current.x += (mouse.current.targetX - mouse.current.x) * 0.045;
    mouse.current.y += (mouse.current.targetY - mouse.current.y) * 0.045;

    if (coreRef.current) {
      coreRef.current.rotation.y = elapsed * 0.12;
      coreRef.current.rotation.x = elapsed * 0.06;
    }

    if (cageRef.current) {
      cageRef.current.rotation.y = -elapsed * 0.08;
      cageRef.current.rotation.z = elapsed * 0.04;
    }

    if (innerRef.current) {
      innerRef.current.rotation.y = elapsed * 0.2;
      const pulse = 0.95 + Math.sin(elapsed * 2.2) * 0.08;
      innerRef.current.scale.set(pulse, pulse, pulse);
    }

    if (ring1Ref.current) ring1Ref.current.rotation.z = elapsed * 0.1;
    if (ring2Ref.current) ring2Ref.current.rotation.z = -elapsed * 0.14;
    if (ring3Ref.current) ring3Ref.current.rotation.y = elapsed * 0.09;

    if (particlesRef.current) {
      particlesRef.current.rotation.y = elapsed * 0.03;
    }

    if (cardsRef.current) {
      cardsRef.current.children.forEach((card, idx) => {
        card.position.y += Math.sin(elapsed * 1.5 + idx) * 0.0015;
        card.rotation.y += 0.003;
      });
    }

    if (rootRef.current) {
      // Parallax rotation
      rootRef.current.rotation.y = mouse.current.x * 0.35 + elapsed * 0.03;
      rootRef.current.rotation.x = mouse.current.y * 0.25;

      // Scroll displacement
      const scrollFactor = Math.min(scrollRef.current / 700, 1.2);
      rootRef.current.position.y = -scrollFactor * 0.8;
      rootRef.current.position.z = -scrollFactor * 1.5;
      const currentScale = Math.max(0.7, 1 - scrollFactor * 0.25);
      rootRef.current.scale.set(currentScale, currentScale, currentScale);
    }
  });

  return (
    <group ref={rootRef}>
      {/* 1. Core Translucent Metallic Glass Sphere */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1.65, 4]} />
        <meshPhysicalMaterial
          color="#111318"
          emissive="#050810"
          roughness={0.18}
          metalness={0.9}
          transmission={0.72}
          thickness={1.2}
          ior={1.5}
          transparent
          opacity={0.88}
        />
      </mesh>

      {/* 2. Geometric Wireframe Cage */}
      <mesh ref={cageRef}>
        <icosahedronGeometry args={[1.82, 1]} />
        <meshStandardMaterial
          color="#64748b"
          wireframe
          transparent
          opacity={0.28}
          roughness={0.3}
          metalness={0.8}
        />
      </mesh>

      {/* 3. Inner Pulsing Core */}
      <mesh ref={innerRef}>
        <sphereGeometry args={[0.75, 32, 32]} />
        <meshBasicMaterial
          color="#f59e0b"
          wireframe
          transparent
          opacity={0.35}
        />
      </mesh>

      {/* 4. Concentric Orbital Rings */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 3.5, 0.4, 0]}>
        <torusGeometry args={[2.35, 0.012, 16, 100]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.35} />
      </mesh>

      <mesh ref={ring2Ref} rotation={[-Math.PI / 4, 0.8, 0]}>
        <torusGeometry args={[2.7, 0.012, 16, 100]} />
        <meshBasicMaterial color="#f59e0b" transparent opacity={0.35} />
      </mesh>

      <mesh ref={ring3Ref} rotation={[Math.PI / 2.2, -0.3, 0]}>
        <torusGeometry args={[3.1, 0.012, 16, 100]} />
        <meshBasicMaterial color="#94a3b8" transparent opacity={0.35} />
      </mesh>

      {/* 5. Floating UI Data Nodes */}
      <group ref={cardsRef}>
        {[
          { pos: [2.1, 0.8, 0.5] as [number, number, number], rot: [0.2, -0.4, 0] as [number, number, number] },
          { pos: [-2.0, -0.6, 0.8] as [number, number, number], rot: [-0.3, 0.5, 0] as [number, number, number] },
          { pos: [1.4, -1.5, -0.4] as [number, number, number], rot: [0.4, 0.2, 0] as [number, number, number] },
          { pos: [-1.6, 1.2, -0.6] as [number, number, number], rot: [-0.2, -0.6, 0] as [number, number, number] },
        ].map((item, i) => (
          <mesh key={i} position={item.pos} rotation={item.rot}>
            <planeGeometry args={[0.48, 0.24]} />
            <meshPhysicalMaterial
              color="#1e293b"
              roughness={0.2}
              metalness={0.5}
              transmission={0.8}
              transparent
              opacity={0.75}
              side={THREE.DoubleSide}
            />
          </mesh>
        ))}
      </group>

      {/* 6. Ambient Particle Dust Cloud */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#e2e8f0"
          size={0.035}
          transparent
          opacity={0.55}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* 7. Lighting System */}
      <directionalLight position={[4, 5, 4]} intensity={2.5} color="#fffbeb" />
      <directionalLight position={[-5, -2, -3]} intensity={1.8} color="#38bdf8" />
      <pointLight position={[0, 2, -2.5]} intensity={3.2} distance={8} color="#f59e0b" />
      <ambientLight intensity={1.2} color="#0f172a" />
    </group>
  );
}

export default function R3FHeroScene() {
  const [dpr, setDpr] = useState(1.5);
  const [perfFactor, setPerfFactor] = useState(1.0);

  return (
    <div
      className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden opacity-90 transition-opacity duration-700"
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 0, 7], fov: 45 }}
        dpr={dpr}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.2,
        }}
      >
        {/* PerformanceMonitor to dynamically adapt quality & DPR on lower-end devices */}
        <PerformanceMonitor
          onIncline={() => setDpr(2)}
          onDecline={() => setDpr(1)}
          onChange={({ factor }) => {
            setPerfFactor(factor);
            setDpr(Math.max(0.75, Math.min(2, 0.75 + 1.25 * factor)));
          }}
        >
          <ArtifactScene perfFactor={perfFactor} />
        </PerformanceMonitor>
      </Canvas>
    </div>
  );
}
