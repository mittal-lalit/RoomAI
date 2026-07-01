import { Suspense, useRef, useState, useCallback, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Environment, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

// --- Procedural textures (no external image assets needed) ---

function makeWoodTexture(tint = '#3a3226') {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = tint;
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 40; i++) {
    ctx.strokeStyle = `rgba(20,15,8,${Math.random() * 0.25 + 0.05})`;
    ctx.lineWidth = Math.random() * 2 + 0.5;
    ctx.beginPath();
    const y = Math.random() * 256;
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(80, y + (Math.random() - 0.5) * 20, 180, y + (Math.random() - 0.5) * 20, 256, y);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

function makeFabricTexture(baseColor) {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, 128, 128);
  ctx.strokeStyle = 'rgba(0,0,0,0.08)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 128; i += 6) {
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(128, i);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 128);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

// Per-style material palettes — swapping `styleKey` morphs the room's colors.
const STYLE_PALETTES = {
  modern: { floor: '#3a3226', wall: '#241F18', sofa: '#2F6F5E', accent: '#C9A468', art: '#C76B4A' },
  scandinavian: { floor: '#cdbfa3', wall: '#3a352b', sofa: '#e8e2d6', accent: '#a9b79a', art: '#8a8275' },
  boho: { floor: '#6b4f33', wall: '#2c241a', sofa: '#c9a468', accent: '#8a6b4f', art: '#b85042' },
  minimalist: { floor: '#d8d3c6', wall: '#1c1a16', sofa: '#f2ede4', accent: '#c9c4b8', art: '#26241f' },
  industrial: { floor: '#2b2520', wall: '#161412', sofa: '#5b5b3f', accent: '#8a8275', art: '#3a3226' },
  luxury: { floor: '#26241f', wall: '#1a1814', sofa: '#7a1f2b', accent: 'C9A468'.toLowerCase() === 'c9a468' ? '#C9A468' : '#C9A468', art: '#C9A468' },
  coastal: { floor: '#d9cdb0', wall: '#2a3438', sofa: '#a9c2c9', accent: '#f2ede4', art: '#5b6b6f' },
};

function lerpColor(hexA, hexB, t) {
  const a = new THREE.Color(hexA);
  const b = new THREE.Color(hexB);
  return a.clone().lerp(b, t);
}

function RoomModel({ scrollRef, styleKey = 'modern', draggable = true, lightTargetRef }) {
  const group = useRef();
  const dragState = useRef({ dragging: false, lastX: 0, lastY: 0, manualRotY: 0, manualRotX: 0 });

  const woodTex = useMemo(() => makeWoodTexture(), []);
  const sofaTex = useMemo(() => makeFabricTexture('#2F6F5E'), []);

  // Material refs so we can morph their color over time when styleKey changes
  const floorMat = useRef();
  const wallMat = useRef();
  const sofaMat = useRef();
  const accentMat = useRef();
  const artMat = useRef();
  const currentColors = useRef({ ...STYLE_PALETTES.modern });
  const targetPalette = useMemo(() => STYLE_PALETTES[styleKey] || STYLE_PALETTES.modern, [styleKey]);

  useFrame((state, delta) => {
    if (!group.current) return;
    const { x, y } = state.pointer;
    const scroll = scrollRef?.current ?? 0;
    const d = dragState.current;

    if (!d.dragging) {
      const targetY = x * 0.4 + scroll * Math.PI * 0.6 + d.manualRotY;
      const targetX = -y * 0.15 + scroll * 0.12 + d.manualRotX;
      group.current.rotation.y += (targetY - group.current.rotation.y) * 0.05;
      group.current.rotation.x += (targetX - group.current.rotation.x) * 0.05;
    }

    // Smoothly morph material colors toward the target palette each frame
    const lerpSpeed = Math.min(1, delta * 2.2);
    ['floor', 'wall', 'sofa', 'accent', 'art'].forEach((key) => {
      currentColors.current[key] = lerpColor(currentColors.current[key], targetPalette[key], lerpSpeed).getStyle();
    });
    if (floorMat.current) floorMat.current.color.set(currentColors.current.floor);
    if (wallMat.current) wallMat.current.color.set(currentColors.current.wall);
    if (sofaMat.current) sofaMat.current.color.set(currentColors.current.sofa);
    if (accentMat.current) accentMat.current.color.set(currentColors.current.accent);
    if (artMat.current) artMat.current.color.set(currentColors.current.art);

    // Cursor-reactive lamp light: brighten/warm as pointer nears the lamp's
    // screen-space position (lamp sits roughly top-right of the model).
    if (lightTargetRef?.current) {
      const dist = Math.hypot(x - 0.45, y - 0.05);
      const intensity = THREE.MathUtils.clamp(1.2 - dist * 1.4, 0.3, 1.6);
      lightTargetRef.current.intensity = THREE.MathUtils.lerp(lightTargetRef.current.intensity, intensity, 0.08);
    }
  });

  // Drag-to-rotate handlers (pointer events on the invisible drag plane)
  const onPointerDown = useCallback((e) => {
    if (!draggable) return;
    e.stopPropagation();
    dragState.current.dragging = true;
    dragState.current.lastX = e.clientX;
    dragState.current.lastY = e.clientY;
  }, [draggable]);

  useEffect(() => {
    if (!draggable) return;
    const onMove = (e) => {
      const d = dragState.current;
      if (!d.dragging) return;
      const dx = e.clientX - d.lastX;
      const dy = e.clientY - d.lastY;
      d.manualRotY += dx * 0.005;
      d.manualRotX = THREE.MathUtils.clamp(d.manualRotX + dy * 0.003, -0.5, 0.5);
      d.lastX = e.clientX;
      d.lastY = e.clientY;
    };
    const onUp = () => { dragState.current.dragging = false; };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, [draggable]);

  return (
    <group ref={group} position={[0, -0.3, 0]} onPointerDown={onPointerDown}>
      <RoundedBox args={[3.4, 0.12, 3.4]} radius={0.05} position={[0, -0.5, 0]}>
        <meshStandardMaterial ref={floorMat} map={woodTex} roughness={0.8} />
      </RoundedBox>

      <RoundedBox args={[3.4, 1.8, 0.1]} radius={0.03} position={[0, 0.4, -1.65]}>
        <meshStandardMaterial ref={wallMat} color="#241F18" roughness={0.9} />
      </RoundedBox>

      <RoundedBox args={[1.6, 0.5, 0.7]} radius={0.08} position={[-0.6, -0.15, 0.3]}>
        <meshStandardMaterial ref={sofaMat} map={sofaTex} roughness={0.7} />
      </RoundedBox>
      <RoundedBox args={[1.6, 0.35, 0.15]} radius={0.06} position={[-0.6, 0.15, -0.02]}>
        <meshStandardMaterial color="#2F6F5E" roughness={0.7} />
      </RoundedBox>

      <RoundedBox args={[0.6, 0.18, 0.6]} radius={0.04} position={[0.6, -0.32, 0.5]}>
        <meshStandardMaterial ref={accentMat} color="#C9A468" roughness={0.3} metalness={0.35} />
      </RoundedBox>

      <mesh position={[1.2, -0.05, -0.8]}>
        <cylinderGeometry args={[0.02, 0.02, 0.9, 8]} />
        <meshStandardMaterial color="#8A8275" />
      </mesh>
      <mesh position={[1.2, 0.42, -0.8]}>
        <coneGeometry args={[0.18, 0.22, 16]} />
        <meshStandardMaterial color="#F2EDE4" emissive="#C9A468" emissiveIntensity={0.3} />
      </mesh>

      <RoundedBox args={[0.5, 0.65, 0.04]} radius={0.02} position={[0.7, 0.55, -1.6]}>
        <meshStandardMaterial ref={artMat} color="#C76B4A" roughness={0.5} />
      </RoundedBox>
    </group>
  );
}

// Moves the camera as the page scrolls (driven by an external 0->1 ref).
function ScrollCamera({ scrollRef }) {
  const { camera } = useThree();
  const base = useRef(new THREE.Vector3(3, 1.6, 3.4));

  useFrame(() => {
    const t = scrollRef?.current ?? 0;
    const targetPos = new THREE.Vector3(
      base.current.x - t * 1.1,
      base.current.y - t * 0.3,
      base.current.z - t * 1.4
    );
    camera.position.lerp(targetPos, 0.06);
    camera.lookAt(0, -0.1, 0);
  });

  return null;
}

function ReactiveLamp({ lightTargetRef }) {
  return <pointLight ref={lightTargetRef} position={[1.2, 0.6, -0.8]} intensity={0.6} color="#C9A468" distance={3} />;
}

export default function Hero3D({ className = '', scrollRef, styleKey, draggable = true }) {
  const [canvasKey, setCanvasKey] = useState(0);
  const lightTargetRef = useRef();

  const handleCreated = useCallback(({ gl }) => {
    const canvasEl = gl.domElement;
    const onLost = (e) => {
      e.preventDefault();
      setCanvasKey((k) => k + 1);
    };
    canvasEl.addEventListener('webglcontextlost', onLost, false);
  }, []);

  return (
    <div className={`relative w-full h-full ${className}`} style={{ touchAction: draggable ? 'none' : 'auto' }}>
      <Canvas
        key={canvasKey}
        camera={{ position: [3, 1.6, 3.4], fov: 38 }}
        dpr={[1, 1.5]}
        gl={{ powerPreference: 'low-power', antialias: true, preserveDrawingBuffer: false }}
        onCreated={handleCreated}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[3, 4, 2]} intensity={1.1} color="#F2EDE4" />
          <ReactiveLamp lightTargetRef={lightTargetRef} />
          <Float speed={1.2} rotationIntensity={0.05} floatIntensity={0.3}>
            <RoomModel scrollRef={scrollRef} styleKey={styleKey} draggable={draggable} lightTargetRef={lightTargetRef} />
          </Float>
          <ScrollCamera scrollRef={scrollRef} />
          <Environment preset="apartment" />
        </Suspense>
      </Canvas>
    </div>
  );
}
