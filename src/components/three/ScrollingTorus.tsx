import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MathUtils } from 'three';
import type { Mesh, MeshPhysicalMaterial } from 'three';
import { interpolateKeyframes } from '@/lib/three-utils';

export function ScrollingTorus() {
  const meshRef = useRef<Mesh>(null);
  const scrollRef = useRef(0);
  const smoothScrollRef = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      scrollRef.current = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    const mesh = meshRef.current;

    // Hero-aware visibility: hide torus during hero section, fade in after
    const heroProgress = Math.min(Math.max(window.scrollY / window.innerHeight, 0), 1);
    if (heroProgress < 0.8) {
      mesh.visible = false;
      return;
    }
    mesh.visible = true;
    const torusOpacity = Math.min((heroProgress - 0.8) / 0.2, 1);
    const mat = mesh.material as MeshPhysicalMaterial;
    mat.transparent = torusOpacity < 1;
    mat.opacity = torusOpacity;

    // Smooth the scroll value
    smoothScrollRef.current = MathUtils.lerp(
      smoothScrollRef.current,
      scrollRef.current,
      delta * 3
    );
    const t = smoothScrollRef.current;

    // Position keyframes — torus drifts across the viewport as user scrolls
    const posX = interpolateKeyframes(t, [
      [0.00, 2.8],
      [0.12, 4.2],
      [0.30, -3.8],
      [0.50, -3.5],
      [0.70, 3.5],
      [0.85, 2.0],
      [1.00, 0.0],
    ]);
    const posY = interpolateKeyframes(t, [
      [0.00, 0.2],
      [0.12, -0.8],
      [0.30, -0.3],
      [0.50, 0.8],
      [0.70, 0.3],
      [0.85, -0.5],
      [1.00, 0.0],
    ]);
    const posZ = interpolateKeyframes(t, [
      [0.00, 0.0],
      [0.12, -1.0],
      [0.30, 0.5],
      [0.50, -0.5],
      [0.70, 0.5],
      [0.85, -0.5],
      [1.00, 0.0],
    ]);

    mesh.position.x = posX;
    mesh.position.y = posY;
    mesh.position.z = posZ;

    // Rotation — idle + scroll-driven
    const time = state.clock.elapsedTime;
    mesh.rotation.x = time * 0.08 + t * Math.PI * 2.5;
    mesh.rotation.y = time * 0.12 + t * Math.PI * 1.8;
    mesh.rotation.z = time * 0.04 + t * Math.PI * 0.6;

    // Scale — slightly larger when centered, smaller when off to the side
    const distFromCenter = Math.abs(posX) / 4.2;
    const scale = 0.85 + (1 - distFromCenter) * 0.35;
    mesh.scale.setScalar(scale);
  });

  return (
    <mesh ref={meshRef}>
      <torusKnotGeometry args={[2.5, 0.55, 150, 32, 2, 3]} />
      <meshPhysicalMaterial
        metalness={1.0}
        roughness={0.07}
        clearcoat={1.0}
        clearcoatRoughness={0.04}
        iridescence={1.0}
        iridescenceIOR={1.5}
        iridescenceThicknessRange={[200, 800]}
        envMapIntensity={2.8}
        color="#b0b0c8"
      />
    </mesh>
  );
}
