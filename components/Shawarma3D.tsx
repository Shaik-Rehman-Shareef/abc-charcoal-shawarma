"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, ContactShadows } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";
import { useScroll, useTransform, MotionValue } from "framer-motion";

/* ------------------------------------------------------------------ */
/* Procedural shawarma rotisserie with painted CanvasTexture for      */
/* realistic char patches, drip streaks, crackle speckle, and a       */
/* matching bump map for surface relief.                              */
/* ------------------------------------------------------------------ */

function paintMeatTexture(): { color: THREE.CanvasTexture; bump: THREE.CanvasTexture } {
  const W = 1024;
  const H = 1024;

  const colorCv = document.createElement("canvas");
  colorCv.width = W;
  colorCv.height = H;
  const c = colorCv.getContext("2d")!;

  // Base vertical gradient: char top → mahogany → caramel → golden → mahogany → char bottom
  const grad = c.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0.0, "#1a0703");
  grad.addColorStop(0.06, "#3a1208");
  grad.addColorStop(0.18, "#6a2510");
  grad.addColorStop(0.34, "#a04a1c");
  grad.addColorStop(0.52, "#d28a3e");
  grad.addColorStop(0.66, "#e2a44a");
  grad.addColorStop(0.78, "#b86a2a");
  grad.addColorStop(0.9, "#5a1d08");
  grad.addColorStop(1.0, "#1a0703");
  c.fillStyle = grad;
  c.fillRect(0, 0, W, H);

  // Subtle horizontal "layer" bands (where slices peel)
  c.globalCompositeOperation = "multiply";
  for (let y = 0; y < H; y += 16 + Math.random() * 18) {
    c.fillStyle = `rgba(40,16,6,${0.06 + Math.random() * 0.06})`;
    c.fillRect(0, y, W, 1 + Math.random() * 2);
  }

  // Vertical drip / char streaks
  c.globalCompositeOperation = "multiply";
  for (let i = 0; i < 120; i++) {
    const x = Math.random() * W;
    const len = H * (0.2 + Math.random() * 0.6);
    const yStart = Math.random() * H * 0.6;
    const w = 2 + Math.random() * 8;
    const alpha = 0.08 + Math.random() * 0.18;
    c.fillStyle = `rgba(20,8,3,${alpha})`;
    c.beginPath();
    c.moveTo(x, yStart);
    c.lineTo(x + (Math.random() - 0.5) * 30, yStart + len);
    c.lineTo(x + (Math.random() - 0.5) * 30 + w, yStart + len);
    c.lineTo(x + w, yStart);
    c.closePath();
    c.fill();
  }

  // Golden highlight patches (caramelised crust)
  c.globalCompositeOperation = "screen";
  for (let i = 0; i < 180; i++) {
    const x = Math.random() * W;
    const y = H * 0.3 + Math.random() * H * 0.4;
    const r = 6 + Math.random() * 28;
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(255,200,110,${0.12 + Math.random() * 0.16})`);
    g.addColorStop(1, "rgba(255,200,110,0)");
    c.fillStyle = g;
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();
  }

  // Dark char patches (burnt edges)
  c.globalCompositeOperation = "multiply";
  for (let i = 0; i < 260; i++) {
    const x = Math.random() * W;
    const yBias = Math.random() < 0.5 ? Math.random() * 0.25 : 0.75 + Math.random() * 0.25;
    const y = yBias * H;
    const r = 4 + Math.random() * 22;
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(8,3,1,${0.45 + Math.random() * 0.35})`);
    g.addColorStop(1, "rgba(8,3,1,0)");
    c.fillStyle = g;
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();
  }

  // Fine speckle (crackle / fat shimmer)
  c.globalCompositeOperation = "source-over";
  const img = c.getImageData(0, 0, W, H);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (Math.random() - 0.5) * 30;
    d[i] = Math.max(0, Math.min(255, d[i] + n));
    d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + n * 0.9));
    d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + n * 0.6));
  }
  c.putImageData(img, 0, 0);

  // ----------------- BUMP MAP -----------------
  const bumpCv = document.createElement("canvas");
  bumpCv.width = W;
  bumpCv.height = H;
  const b = bumpCv.getContext("2d")!;
  // Start neutral grey
  b.fillStyle = "#808080";
  b.fillRect(0, 0, W, H);

  // Layer "ridges" — small raised lumps simulating folded meat
  for (let i = 0; i < 900; i++) {
    const x = Math.random() * W;
    const y = Math.random() * H;
    const r = 4 + Math.random() * 18;
    const high = Math.random() < 0.5;
    const g = b.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, high ? "rgba(255,255,255,0.55)" : "rgba(0,0,0,0.45)");
    g.addColorStop(1, "rgba(128,128,128,0)");
    b.fillStyle = g;
    b.beginPath();
    b.arc(x, y, r, 0, Math.PI * 2);
    b.fill();
  }
  // Horizontal layer grooves (subtle)
  for (let y = 0; y < H; y += 14 + Math.random() * 8) {
    b.fillStyle = `rgba(0,0,0,${0.1 + Math.random() * 0.12})`;
    b.fillRect(0, y, W, 1 + Math.random() * 1.6);
  }
  // Vertical streak grooves
  for (let i = 0; i < 60; i++) {
    const x = Math.random() * W;
    b.fillStyle = `rgba(0,0,0,${0.08 + Math.random() * 0.1})`;
    b.fillRect(x, Math.random() * H * 0.4, 1 + Math.random() * 2, H * (0.3 + Math.random() * 0.5));
  }

  const colorTex = new THREE.CanvasTexture(colorCv);
  colorTex.wrapS = THREE.RepeatWrapping;
  colorTex.anisotropy = 8;
  colorTex.colorSpace = THREE.SRGBColorSpace;

  const bumpTex = new THREE.CanvasTexture(bumpCv);
  bumpTex.wrapS = THREE.RepeatWrapping;
  bumpTex.anisotropy = 8;

  return { color: colorTex, bump: bumpTex };
}

function useMeatGeometry() {
  return useMemo(() => {
    const TOP_Y = 1.5;
    const BOT_Y = -1.0;
    const samples = 200;
    const pts: THREE.Vector2[] = [];
    pts.push(new THREE.Vector2(0.001, BOT_Y - 0.001));
    for (let i = 0; i < samples; i++) {
      const t = i / (samples - 1);
      const y = BOT_Y + t * (TOP_Y - BOT_Y);
      const taper =
        1 - Math.pow(Math.abs(t - 0.42) * 1.85, 1.9) - (t > 0.92 ? (t - 0.92) * 6 : 0);
      const base = 0.62 * Math.max(0.08, taper);
      const lobe = Math.sin(t * Math.PI * 5.7) * 0.014;
      const micro = Math.sin(t * Math.PI * 41) * 0.008;
      const noise = (Math.random() - 0.5) * 0.008;
      const r = Math.max(0.02, base + lobe + micro + noise);
      pts.push(new THREE.Vector2(r, y));
    }
    pts.push(new THREE.Vector2(0.001, TOP_Y + 0.001));
    const geo = new THREE.LatheGeometry(pts, 128);
    geo.computeVertexNormals();
    return geo;
  }, []);
}

function MeatStack({ scrollY }: { scrollY: MotionValue<number> }) {
  const group = useRef<THREE.Group>(null!);
  const geo = useMeatGeometry();
  const { color, bump } = useMemo(() => paintMeatTexture(), []);

  useFrame((_, delta) => {
    if (!group.current) return;
    const scroll = scrollY.get();
    group.current.rotation.y += delta * 0.32 + scroll * 0.0011;
    group.current.rotation.x = -0.02 + Math.sin(scroll * 0.005) * 0.025;
  });

  return (
    <group ref={group}>
      {/* Steel spit */}
      <mesh position={[0, 0.25, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 3.4, 24]} />
        <meshStandardMaterial color="#2c2823" metalness={0.95} roughness={0.3} />
      </mesh>
      {/* Top cap */}
      <mesh position={[0, 1.78, 0]}>
        <cylinderGeometry args={[0.15, 0.1, 0.16, 18]} />
        <meshStandardMaterial color="#1a1815" metalness={0.95} roughness={0.32} />
      </mesh>
      <mesh position={[0, 1.7, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.035, 18]} />
        <meshStandardMaterial color="#0e0c0a" metalness={0.85} roughness={0.45} />
      </mesh>

      {/* Drip pan */}
      <mesh position={[0, -1.22, 0]} receiveShadow>
        <cylinderGeometry args={[1.05, 0.75, 0.16, 36]} />
        <meshStandardMaterial color="#1e1a16" metalness={0.7} roughness={0.5} />
      </mesh>
      <mesh position={[0, -1.13, 0]}>
        <cylinderGeometry args={[1.02, 1.02, 0.02, 36]} />
        <meshStandardMaterial color="#3a2412" metalness={0.4} roughness={0.7} />
      </mesh>

      {/* THE MEAT */}
      <mesh geometry={geo} castShadow receiveShadow>
        <meshStandardMaterial
          map={color}
          bumpMap={bump}
          bumpScale={0.06}
          roughness={0.72}
          metalness={0.05}
        />
      </mesh>
    </group>
  );
}

function HeatingElement({ side = 1 }: { side?: 1 | -1 }) {
  const ref = useRef<THREE.Group>(null!);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    const flick = 1.6 + Math.sin(t * 7 + side) * 0.15 + Math.random() * 0.08;
    ref.current.traverse((c) => {
      const m = (c as THREE.Mesh).material as THREE.MeshStandardMaterial;
      if (m && m.emissive && m.emissive.r > 0.5) m.emissiveIntensity = flick;
    });
  });

  const xOff = 0.92 * side;
  return (
    <group ref={ref} position={[xOff, -0.1, 0]}>
      {[-0.1, 0.1].map((dz, i) => (
        <mesh key={i} position={[0, 0, dz]}>
          <cylinderGeometry args={[0.03, 0.03, 1.95, 16]} />
          <meshStandardMaterial
            color="#ff5a18"
            emissive="#ff4a14"
            emissiveIntensity={1.8}
            roughness={0.4}
          />
        </mesh>
      ))}
      <mesh position={[0, 0.97, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.1, 0.03, 12, 24, Math.PI]} />
        <meshStandardMaterial
          color="#ff5a18"
          emissive="#ff4a14"
          emissiveIntensity={1.8}
          roughness={0.4}
        />
      </mesh>
      <mesh position={[0, -1.0, 0]}>
        <boxGeometry args={[0.08, 0.12, 0.32]} />
        <meshStandardMaterial color="#1a1714" metalness={0.8} roughness={0.4} />
      </mesh>
      <pointLight
        position={[-0.2 * side, 0, 0]}
        color="#ff6a22"
        intensity={1.8}
        distance={2.2}
      />
    </group>
  );
}

function CoalBed() {
  const coals = useMemo(() => {
    const arr: { p: [number, number, number]; s: number; hot: boolean }[] = [];
    for (let i = 0; i < 70; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.random() * 0.88;
      arr.push({
        p: [Math.cos(a) * r, -1.55 + Math.random() * 0.05, Math.sin(a) * r],
        s: 0.065 + Math.random() * 0.075,
        hot: Math.random() < 0.5,
      });
    }
    return arr;
  }, []);

  const groupRef = useRef<THREE.Group>(null!);
  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.children.forEach((c, i) => {
      if (!coals[i]?.hot) return;
      const m = (c as THREE.Mesh).material as THREE.MeshStandardMaterial;
      if (m && m.emissiveIntensity !== undefined) {
        m.emissiveIntensity = 1.1 + Math.sin(t * 3 + i * 1.3) * 0.55 + Math.random() * 0.2;
      }
    });
  });

  return (
    <group ref={groupRef}>
      {coals.map((c, i) => (
        <mesh key={i} position={c.p}>
          <dodecahedronGeometry args={[c.s, 0]} />
          <meshStandardMaterial
            color={c.hot ? "#3a0f04" : "#0a0807"}
            emissive={c.hot ? "#ff4410" : "#000000"}
            emissiveIntensity={c.hot ? 1.4 : 0}
            roughness={0.95}
          />
        </mesh>
      ))}
      <pointLight position={[0, -1.35, 0]} color="#ff5018" intensity={3} distance={3} />
    </group>
  );
}

function Embers() {
  const points = useRef<THREE.Points>(null!);
  const { positions, count } = useMemo(() => {
    const n = 180;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 1.8;
      arr[i * 3 + 1] = -1.5 + Math.random() * 0.3;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 1.8;
    }
    return { positions: arr, count: n };
  }, []);

  useFrame((_, delta) => {
    if (!points.current) return;
    const geo = points.current.geometry as THREE.BufferGeometry;
    const arr = geo.attributes.position.array as Float32Array;
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += delta * (0.35 + Math.random() * 0.5);
      arr[i * 3] += (Math.random() - 0.5) * delta * 0.05;
      if (arr[i * 3 + 1] > 1.8) {
        arr[i * 3 + 1] = -1.5;
        arr[i * 3] = (Math.random() - 0.5) * 1.8;
        arr[i * 3 + 2] = (Math.random() - 0.5) * 1.8;
      }
    }
    geo.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.028}
        color="#ff8a32"
        transparent
        opacity={0.85}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function Scene({ scrollY }: { scrollY: MotionValue<number> }) {
  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight
        position={[3, 4, 2]}
        intensity={1.1}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <spotLight
        position={[-2, 3, 2]}
        intensity={0.6}
        angle={0.7}
        penumbra={0.6}
        color="#ffd9a8"
      />
      <Environment preset="warehouse" />
      <MeatStack scrollY={scrollY} />
      <HeatingElement side={1} />
      <HeatingElement side={-1} />
      <CoalBed />
      <Embers />
      <ContactShadows
        position={[0, -1.7, 0]}
        opacity={0.55}
        scale={7}
        blur={2.6}
        far={3}
      />
    </>
  );
}

export default function Shawarma3D() {
  const { scrollY } = useScroll();
  const camZ = useTransform(scrollY, [0, 2000], [5.0, 3.6]);
  const camY = useTransform(scrollY, [0, 2000], [0.25, -0.4]);

  function CameraRig() {
    useFrame(({ camera }) => {
      camera.position.z = camZ.get();
      camera.position.y = camY.get();
      camera.lookAt(0, 0.1, 0);
    });
    return null;
  }

  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [0, 0.25, 5.0], fov: 32 }}
      gl={{ antialias: true, alpha: true }}
    >
      <CameraRig />
      <Scene scrollY={scrollY} />
    </Canvas>
  );
}
