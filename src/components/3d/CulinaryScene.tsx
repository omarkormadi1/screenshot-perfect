import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import * as THREE from 'three';

type Palette = { ceramic: string; gold: string; leaf: string; crimson: string; stone: string; fill: string };

function ribbonGeometry() {
  const positions: number[] = [];
  const indices: number[] = [];
  const segments = 140;
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const a = t * Math.PI * 4.1;
    const r = 0.68 * (1 - t * 0.45);
    const width = 0.15 + Math.sin(t * Math.PI) * 0.2;
    for (const side of [-1, 1]) {
      positions.push(Math.cos(a) * (r + side * width / 2), 0.15 + t * 1.08 + side * Math.sin(a * 0.7) * 0.09, Math.sin(a) * (r + side * width / 2));
    }
    if (i < segments) { const p = i * 2; indices.push(p, p + 1, p + 2, p + 1, p + 3, p + 2); }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function Composition({ palette, reduced, onReady }: { palette: Palette; reduced: boolean; onReady: () => void }) {
  const group = useRef<THREE.Group>(null);
  const ready = useRef(false);
  const { size } = useThree();
  const mobile = size.width < 640;
  const geometry = useMemo(ribbonGeometry, []);
  const profile = useMemo(() => [new THREE.Vector2(0, 0.07), new THREE.Vector2(1.12, 0.07), new THREE.Vector2(1.35, 0.1), new THREE.Vector2(1.57, 0.19), new THREE.Vector2(1.88, 0.31), new THREE.Vector2(2.02, 0.34), new THREE.Vector2(2.04, 0.3), new THREE.Vector2(1.91, 0.25), new THREE.Vector2(1.48, 0.08), new THREE.Vector2(1.2, 0), new THREE.Vector2(0, 0)], []);
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas'); canvas.width = 256; canvas.height = 256;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = palette.ceramic; ctx.fillRect(0, 0, 256, 256);
      ctx.fillStyle = palette.stone;
      for (let i = 0; i < 4500; i++) { ctx.globalAlpha = 0.025 + (i % 4) * 0.01; ctx.fillRect((i * 67) % 256, (i * 131 + Math.floor(i / 256) * 17) % 256, 1, 1); }
    }
    const map = new THREE.CanvasTexture(canvas); map.colorSpace = THREE.SRGBColorSpace;
    return map;
  }, [palette]);
  useEffect(() => () => { geometry.dispose(); texture.dispose(); }, [geometry, texture]);
  useFrame((state, delta) => {
    if (!ready.current) { ready.current = true; onReady(); }
    if (!group.current || reduced) return;
    const dt = Math.min(delta, 0.05);
    const scroll = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1);
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, -0.25 + state.pointer.x * 0.16 + scroll * 0.5, 3, dt);
    group.current.rotation.z = THREE.MathUtils.damp(group.current.rotation.z, -0.12 + state.pointer.y * 0.05, 3, dt);
    group.current.position.y = (mobile ? -2.5 : -0.35) + Math.sin(state.clock.elapsedTime * 0.5) * 0.035 - scroll * 0.35;
  });
  return <group ref={group} position={mobile ? [0.7, -2.5, 0] : [2.1, -0.35, 0]} rotation={[0.13, -0.25, -0.12]} scale={mobile ? 0.58 : 1}>
    <mesh castShadow receiveShadow><latheGeometry args={[profile, 96]} /><meshPhysicalMaterial color={palette.ceramic} map={texture} roughness={0.28} metalness={0.03} clearcoat={0.4} side={THREE.DoubleSide} /></mesh>
    <mesh position={[0, 0.33, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[1.99, 0.008, 8, 96]} /><meshStandardMaterial color={palette.gold} metalness={0.8} roughness={0.3} /></mesh>
    <mesh geometry={geometry} position={[0, 0.07, 0]} castShadow><meshPhysicalMaterial color={palette.gold} metalness={0.65} roughness={0.32} side={THREE.DoubleSide} clearcoat={0.5} /></mesh>
    {[0, 1, 2, 3, 4, 5].map(i => {
      const angle = i * 0.82 + 0.3;
      return <group key={i} position={[Math.cos(angle) * 0.95, 0.12, Math.sin(angle) * 0.95]} rotation={[0, -angle, 0]}>
        <mesh castShadow scale={[0.23, 0.045, 0.11]} rotation={[0, 0, -0.24]}><sphereGeometry args={[1, 20, 12]} /><meshStandardMaterial color={palette.leaf} roughness={0.43} /></mesh>
        <mesh castShadow position={[0.13, 0.025, 0.12]} scale={[0.075, 0.06, 0.075]}><sphereGeometry args={[1, 20, 12]} /><meshPhysicalMaterial color={palette.crimson} roughness={0.2} clearcoat={0.7} /></mesh>
      </group>;
    })}
    {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => <mesh key={i} position={[Math.cos(i * 1.9) * (0.9 + (i % 3) * 0.15), 0.11, Math.sin(i * 1.9) * (0.9 + (i % 3) * 0.15)]} scale={[0.025, 0.013, 0.032]} rotation={[0, i, i * 0.3]}><icosahedronGeometry args={[1, 0]} /><meshStandardMaterial color={palette.gold} metalness={0.5} roughness={0.5} /></mesh>)}
    <mesh position={[0.35, 1.95, -0.1]} rotation={[0.5, 0.2, -0.6]} scale={[0.3, 0.012, 0.14]}><sphereGeometry args={[1, 24, 12]} /><meshStandardMaterial color={palette.leaf} roughness={0.5} /></mesh>
  </group>;
}

export default function CulinaryScene() {
  const wrapper = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);
  const [palette, setPalette] = useState<Palette | null>(null);
  const [supported, setSupported] = useState(true);
  useEffect(() => {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!context) { setSupported(false); return; }
    context.getExtension('WEBGL_lose_context')?.loseContext();
    const styles = getComputedStyle(document.documentElement);
    // Resolve OKLCH tokens through the browser to RGB, which Three can parse.
    const resolve = (token: string) => {
      const node = document.createElement('span'); node.style.color = styles.getPropertyValue(token); document.body.append(node);
      const color = getComputedStyle(node).color; node.remove();
      const ctx = document.createElement('canvas').getContext('2d');
      if (!ctx) return color;
      ctx.fillStyle = color; ctx.fillRect(0, 0, 1, 1);
      const pixel = ctx.getImageData(0, 0, 1, 1).data;
      return `rgb(${pixel[0] ?? 0},${pixel[1] ?? 0},${pixel[2] ?? 0})`;
    };
    setPalette({ ceramic: resolve('--scene-ceramic'), gold: resolve('--scene-gold'), leaf: resolve('--scene-leaf'), crimson: resolve('--scene-crimson'), stone: resolve('--scene-stone'), fill: resolve('--scene-fill') });
    const observer = new IntersectionObserver(([entry]) => setVisible(entry?.isIntersecting ?? false), { threshold: 0.01 });
    if (wrapper.current) observer.observe(wrapper.current);
    return () => observer.disconnect();
  }, []);
  if (!supported) return <div className="scene-fallback" role="img" aria-label="Adem Jmel culinary composition"><div className="fallback-disc"><span>Aj.</span></div></div>;
  return <div ref={wrapper} className="hero-scene" data-scene-ready={ready ? 'true' : undefined} aria-label="Interactive sculptural culinary composition">
    {palette && <Canvas camera={{ position: [0, 6.5, 8.2], fov: 36 }} dpr={[1, 1.5]} shadows={{ type: THREE.PCFShadowMap }} frameloop={visible && !reduced ? 'always' : 'demand'} gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}>
      <ambientLight intensity={0.55} />
      <directionalLight position={[-3, 7, 4]} intensity={3} color={palette.ceramic} castShadow shadow-mapSize={[1024, 1024]} />
      <directionalLight position={[5, 2, -4]} intensity={2} color={palette.gold} />
      <Environment resolution={128}><Lightformer intensity={3} position={[0, 5, -3]} scale={[8, 3, 1]} color={palette.ceramic} /><Lightformer intensity={1.5} position={[-5, 1, 2]} rotation-y={Math.PI / 2} scale={[8, 5, 1]} color={palette.fill} /></Environment>
      <Composition palette={palette} reduced={Boolean(reduced)} onReady={() => setReady(true)} />
    </Canvas>}
  </div>;
}