import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { motion, useMotionValueEvent, useTransform, type MotionValue } from 'framer-motion';
import { useCinematicReducedMotion } from '@/hooks/use-cinematic-reduced-motion';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';

type Palette = { ceramic: string; gold: string; leaf: string; crimson: string; stone: string; fill: string; shadow: string };

function ribbonGeometry() {
  const positions: number[] = [];
  const indices: number[] = [];
  const segments = 120;
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const angle = t * Math.PI * 4.1;
    const radius = 0.68 * (1 - t * 0.45);
    const width = 0.15 + Math.sin(t * Math.PI) * 0.2;
    for (const side of [-1, 1]) {
      positions.push(Math.cos(angle) * (radius + side * width / 2), 0.15 + t * 1.08 + side * Math.sin(angle * 0.7) * 0.09, Math.sin(angle) * (radius + side * width / 2));
    }
    if (i < segments) {
      const point = i * 2;
      indices.push(point, point + 1, point + 2, point + 1, point + 3, point + 2);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function Composition({ palette, progress, reduced, onReady }: { palette: Palette; progress: MotionValue<number>; reduced: boolean; onReady: () => void }) {
  const group = useRef<THREE.Group>(null);
  const halo = useRef<THREE.Mesh>(null);
  const ready = useRef(false);
  const time = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const { size, camera } = useThree();
  const mobile = size.width < 768;
  const geometry = useMemo(ribbonGeometry, []);
  const profile = useMemo(() => [new THREE.Vector2(0, 0.07), new THREE.Vector2(1.12, 0.07), new THREE.Vector2(1.35, 0.1), new THREE.Vector2(1.57, 0.19), new THREE.Vector2(1.88, 0.31), new THREE.Vector2(2.02, 0.34), new THREE.Vector2(2.04, 0.3), new THREE.Vector2(1.91, 0.25), new THREE.Vector2(1.48, 0.08), new THREE.Vector2(1.2, 0), new THREE.Vector2(0, 0)], []);
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const context = canvas.getContext('2d');
    if (context) {
      context.fillStyle = palette.ceramic;
      context.fillRect(0, 0, 256, 256);
      context.fillStyle = palette.stone;
      for (let i = 0; i < 4500; i++) {
        context.globalAlpha = 0.025 + (i % 4) * 0.01;
        context.fillRect((i * 67) % 256, (i * 131 + Math.floor(i / 256) * 17) % 256, 1, 1);
      }
    }
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    return map;
  }, [palette]);

  useEffect(() => {
    const move = (event: PointerEvent) => {
      pointer.current = { x: event.clientX / window.innerWidth * 2 - 1, y: event.clientY / window.innerHeight * 2 - 1 };
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);
  useEffect(() => () => { geometry.dispose(); texture.dispose(); }, [geometry, texture]);

  useFrame((_, delta) => {
    if (!ready.current) { ready.current = true; onReady(); }
    if (!group.current) return;
    const dt = Math.min(delta, 0.05);
    const value = THREE.MathUtils.clamp(progress.get(), 0, 1);
    if (!reduced) time.current += dt;
    const drift = reduced ? 0 : Math.sin(time.current * 0.45) * 0.04;
    const baseX = mobile ? 0.6 : 2.05;
    const baseY = mobile ? -1.85 : -0.3;
    group.current.position.x = THREE.MathUtils.damp(group.current.position.x, baseX - value * (mobile ? 1.3 : 2.8), 3.2, dt);
    group.current.position.y = THREE.MathUtils.damp(group.current.position.y, baseY + drift + value * 0.9, 3.2, dt);
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, -0.25 + value * Math.PI * 2.2 + pointer.current.x * 0.13, 3, dt);
    group.current.rotation.z = THREE.MathUtils.damp(group.current.rotation.z, -0.12 + value * 0.4 - pointer.current.y * 0.035, 3, dt);
    const scale = (mobile ? 0.56 : 1) * (1 + Math.sin(value * Math.PI) * 0.3);
    group.current.scale.setScalar(THREE.MathUtils.damp(group.current.scale.x, scale, 3, dt));
    camera.position.x = THREE.MathUtils.damp(camera.position.x, value * 1.1, 2.8, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, (mobile ? 7.2 : 6.5) - value * 3.1, 2.8, dt);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, (mobile ? 9.3 : 8.2) - value * 2.7, 2.8, dt);
    camera.lookAt(0, 0.25, 0);
    if (halo.current) halo.current.rotation.z = time.current * 0.035 + value * 0.8;
  });

  return <>
    <group ref={group} position={[mobile ? 0.6 : 2.05, mobile ? -1.85 : -0.3, 0]} rotation={[0.13, -0.25, -0.12]} scale={mobile ? 0.56 : 1}>
      <mesh castShadow receiveShadow>
        <latheGeometry args={[profile, 80]} />
        <meshPhysicalMaterial color={palette.ceramic} map={texture} roughness={0.28} metalness={0.03} clearcoat={0.4} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.33, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.99, 0.008, 8, 80]} />
        <meshStandardMaterial color={palette.gold} metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh geometry={geometry} position={[0, 0.07, 0]} castShadow>
        <meshPhysicalMaterial color={palette.gold} metalness={0.65} roughness={0.32} side={THREE.DoubleSide} clearcoat={0.5} />
      </mesh>
      {[0, 1, 2, 3, 4, 5].map(i => {
        const angle = i * 0.82 + 0.3;
        return <group key={i} position={[Math.cos(angle) * 0.95, 0.12, Math.sin(angle) * 0.95]} rotation={[0, -angle, 0]}>
          <mesh castShadow scale={[0.23, 0.045, 0.11]} rotation={[0, 0, -0.24]}><sphereGeometry args={[1, 16, 10]} /><meshStandardMaterial color={palette.leaf} roughness={0.43} /></mesh>
          <mesh castShadow position={[0.13, 0.025, 0.12]} scale={[0.075, 0.06, 0.075]}><sphereGeometry args={[1, 16, 10]} /><meshPhysicalMaterial color={palette.crimson} roughness={0.2} clearcoat={0.7} /></mesh>
        </group>;
      })}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => <mesh key={i} position={[Math.cos(i * 1.9) * (0.9 + (i % 3) * 0.15), 0.11, Math.sin(i * 1.9) * (0.9 + (i % 3) * 0.15)]} scale={[0.025, 0.013, 0.032]} rotation={[0, i, i * 0.3]}><icosahedronGeometry args={[1, 0]} /><meshStandardMaterial color={palette.gold} metalness={0.5} roughness={0.5} /></mesh>)}
      <mesh position={[0.35, 1.95, -0.1]} rotation={[0.5, 0.2, -0.6]} scale={[0.3, 0.012, 0.14]}><sphereGeometry args={[1, 20, 10]} /><meshStandardMaterial color={palette.leaf} roughness={0.5} /></mesh>
      <mesh ref={halo} position={[0, 0.5, -0.5]} rotation={[Math.PI / 2.6, 0.2, 0]}>
        <torusGeometry args={[2.65, 0.006, 6, 96]} />
        <meshBasicMaterial color={palette.gold} transparent opacity={0.3} />
      </mesh>
    </group>
    <mesh position={[0, -0.48, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[18, 18]} />
      <shadowMaterial color={palette.shadow} transparent opacity={0.24} />
    </mesh>
  </>;
}

export default function CulinaryScene({ progress }: { progress: MotionValue<number> }) {
  const reduced = useCinematicReducedMotion();
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);
  const [palette, setPalette] = useState<Palette | null>(null);
  const [supported, setSupported] = useState(true);
  const opacity = useTransform(progress, [0, 0.72, 0.93, 1], [1, 1, 0.35, 0]);
  useMotionValueEvent(progress, 'change', latest => setVisible(latest < 0.995));

  useEffect(() => {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!context) { setSupported(false); return; }
    context.getExtension('WEBGL_lose_context')?.loseContext();
    const styles = getComputedStyle(document.documentElement);
    const resolve = (token: string) => {
      const node = document.createElement('span');
      node.style.color = styles.getPropertyValue(token);
      document.body.append(node);
      const color = getComputedStyle(node).color;
      node.remove();
      const context2d = document.createElement('canvas').getContext('2d');
      if (!context2d) return color;
      context2d.fillStyle = color;
      context2d.fillRect(0, 0, 1, 1);
      const pixel = context2d.getImageData(0, 0, 1, 1).data;
      return `rgb(${pixel[0] ?? 0},${pixel[1] ?? 0},${pixel[2] ?? 0})`;
    };
    setPalette({ ceramic: resolve('--scene-ceramic'), gold: resolve('--scene-gold'), leaf: resolve('--scene-leaf'), crimson: resolve('--scene-crimson'), stone: resolve('--scene-stone'), fill: resolve('--scene-fill'), shadow: resolve('--scene-shadow') });
  }, []);

  if (!supported) return <motion.div className="scene-fallback scene-fallback-fixed" style={{ opacity }} role="img" aria-label="Adem Jmel culinary monogram"><div className="fallback-disc"><span>Aj.</span></div></motion.div>;
  return <motion.div className="hero-scene" style={{ opacity }} data-scene-ready={ready ? 'true' : undefined} role="img" aria-label="Interactive sculptural culinary composition">
    {palette && <Canvas camera={{ position: [0, 6.5, 8.2], fov: 36 }} dpr={[1, 1.35]} shadows={{ type: THREE.PCFShadowMap }} frameloop={visible && !reduced ? 'always' : 'demand'} gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}>
      <ambientLight intensity={0.65} />
      <directionalLight position={[-3, 7, 4]} intensity={3} color={palette.ceramic} castShadow shadow-mapSize={[1024, 1024]} />
      <directionalLight position={[5, 2, -4]} intensity={2} color={palette.gold} />
      <Environment resolution={128}><Lightformer intensity={3} position={[0, 5, -3]} scale={[8, 3, 1]} color={palette.ceramic} /><Lightformer intensity={1.5} position={[-5, 1, 2]} rotation-y={Math.PI / 2} scale={[8, 5, 1]} color={palette.fill} /></Environment>
      <Composition palette={palette} progress={progress} reduced={Boolean(reduced)} onReady={() => setReady(true)} />
    </Canvas>}
  </motion.div>;
}
