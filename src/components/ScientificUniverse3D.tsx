import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function DnaDoubleHelix({ position }: { position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);
  const pairs = 18;

  const nodes = useMemo(() => {
    const arr: Array<{
      y: number;
      x1: number;
      z1: number;
      x2: number;
      z2: number;
      angle: number;
    }> = [];
    for (let i = 0; i < pairs; i++) {
      const t = (i / (pairs - 1)) * Math.PI * 2.6;
      const y = (i - pairs / 2) * 0.42;
      const r = 1.25;
      arr.push({
        y,
        x1: Math.cos(t) * r,
        z1: Math.sin(t) * r,
        x2: Math.cos(t + Math.PI) * r,
        z2: Math.sin(t + Math.PI) * r,
        angle: t,
      });
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = clock.getElapsedTime() * 0.35;
    groupRef.current.rotation.z = Math.sin(clock.getElapsedTime() * 0.25) * 0.12;
  });

  return (
    <group ref={groupRef} position={position} rotation={[0.2, 0, -0.25]}>
      {nodes.map((n, idx) => (
        <group key={idx}>
          {/* Strand A nucleotide */}
          <mesh position={[n.x1, n.y, n.z1]}>
            <sphereGeometry args={[0.09, 12, 12]} />
            <meshStandardMaterial
              color={idx % 3 === 0 ? '#FF4D1C' : '#F8FAFC'}
              emissive={idx % 3 === 0 ? '#FF4D1C' : '#475569'}
              emissiveIntensity={0.65}
            />
          </mesh>
          {/* Strand B nucleotide */}
          <mesh position={[n.x2, n.y, n.z2]}>
            <sphereGeometry args={[0.09, 12, 12]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? '#94A3B8' : '#FF4D1C'}
              emissive={idx % 2 === 0 ? '#334155' : '#FF4D1C'}
              emissiveIntensity={0.55}
            />
          </mesh>
          {/* Base-pair rung */}
          <mesh position={[0, n.y, 0]} rotation={[0, -n.angle, Math.PI / 2]}>
            <cylinderGeometry args={[0.018, 0.018, 2.5, 6]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.22} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function MolecularLabCluster({ position }: { position: [number, number, number] }) {
  const clusterRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (clusterRef.current) {
      clusterRef.current.rotation.x = t * 0.22;
      clusterRef.current.rotation.y = t * 0.3;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = -t * 0.4;
    }
  });

  return (
    <group position={position}>
      <group ref={clusterRef}>
        <mesh>
          <icosahedronGeometry args={[1.35, 1]} />
          <meshBasicMaterial color="#FF4D1C" wireframe transparent opacity={0.32} />
        </mesh>
        <mesh scale={0.55}>
          <octahedronGeometry args={[1.2, 0]} />
          <meshStandardMaterial
            color="#F8FAFC"
            emissive="#FF4D1C"
            emissiveIntensity={0.35}
            wireframe
          />
        </mesh>
      </group>
      <mesh ref={ringRef} rotation={[Math.PI / 3, 0.3, 0]}>
        <torusGeometry args={[2.1, 0.02, 8, 64]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.25} />
      </mesh>
    </group>
  );
}

function BioinformaticsDataLattice({ position }: { position: [number, number, number] }) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const cols = 18;
    const rows = 12;
    const arr = new Float32Array(cols * rows * 3);
    let idx = 0;
    for (let x = 0; x < cols; x++) {
      for (let z = 0; z < rows; z++) {
        arr[idx++] = (x - cols / 2) * 0.42;
        arr[idx++] = 0;
        arr[idx++] = (z - rows / 2) * 0.42;
      }
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    if (!pointsRef.current) return;
    const t = clock.getElapsedTime();
    const posAttr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const z = posAttr.getZ(i);
      posAttr.setY(i, Math.sin(x * 0.9 + t * 1.4) * Math.cos(z * 0.9 + t) * 0.48);
    }
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef} position={position} rotation={[0.25, 0.3, 0]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#FF4D1C" size={0.075} transparent opacity={0.65} />
    </points>
  );
}

function BiologicalNetworkSphere({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.getElapsedTime() * 0.2;
    ref.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.15) * 0.25;
  });

  return (
    <group ref={ref} position={position}>
      <mesh>
        <icosahedronGeometry args={[1.8, 2]} />
        <meshBasicMaterial color="#94A3B8" wireframe transparent opacity={0.18} />
      </mesh>
      <mesh scale={0.75}>
        <dodecahedronGeometry args={[1.5, 0]} />
        <meshBasicMaterial color="#FF4D1C" wireframe transparent opacity={0.28} />
      </mesh>
    </group>
  );
}

function AmbientSpaceParticles({ isMobile }: { isMobile: boolean }) {
  const count = isMobile ? 350 : 900;
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 18;
      arr[i * 3 + 1] = -Math.random() * 38 + 4;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 10 - 1;
    }
    return arr;
  }, [count]);

  useFrame(({ clock }) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.05) * 0.08;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#F8FAFC" size={0.045} transparent opacity={0.35} />
    </points>
  );
}

function ScrollCameraRig({ reduced }: { reduced: boolean }) {
  const targetY = useRef(0);
  const targetZ = useRef(7.5);

  useFrame(({ camera, pointer }) => {
    const maxScroll = Math.max(
      document.documentElement.scrollHeight - window.innerHeight,
      1
    );
    const progress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);

    targetY.current = -progress * 30;
    targetZ.current = 7.5 - Math.sin(progress * Math.PI) * 1.4;

    if (reduced) {
      camera.position.set(0, targetY.current, 7.5);
      return;
    }

    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY.current, 0.06);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ.current, 0.06);
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 0.6, 0.05);
    camera.lookAt(0, camera.position.y - 0.3, 0);
  });

  return null;
}

export default function ScientificUniverse3D() {
  const [reduced, setReduced] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    setIsMobile(window.innerWidth < 768);

    const onScroll = () => {
      // Fade in persistent 3D universe cleanly once scrolled past top hero intro
      setVisible(window.scrollY > window.innerHeight * 0.35);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 transition-opacity duration-700 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 7.5], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.45} />
        <pointLight position={[5, 5, 5]} intensity={1.4} color="#FF4D1C" />
        <pointLight position={[-5, -10, 4]} intensity={0.9} color="#F8FAFC" />

        <ScrollCameraRig reduced={reduced} />
        <AmbientSpaceParticles isMobile={isMobile} />

        {/* Section-aligned 3D scientific structures */}
        <DnaDoubleHelix position={[isMobile ? 1.5 : 3.4, -5.5, -1.5]} />
        <MolecularLabCluster position={[isMobile ? -1.4 : -3.4, -12.5, -1.2]} />
        <BioinformaticsDataLattice position={[isMobile ? 0 : 2.8, -19.5, -1.6]} />
        <BiologicalNetworkSphere position={[isMobile ? -1.2 : -3.2, -26.5, -1.4]} />
      </Canvas>
    </div>
  );
}
