import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import { HeroComposition } from './HeroComposition';

/**
 * Dedicated R3F Canvas for the hero "Creation of Adam" holographic figures.
 * Fixed overlay at z-index: 2 (above torus at 0, below content at 10).
 * Fades out as hero scrolls past, then unmounts entirely to free GPU memory.
 */
export function HeroScene() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const progress = Math.min(Math.max(window.scrollY / window.innerHeight, 0), 1);

          if (wrapperRef.current) {
            const opacity = progress < 0.7 ? 1 : Math.max(1 - (progress - 0.7) / 0.3, 0);
            wrapperRef.current.style.opacity = String(opacity);
          }

          if (progress > 0.98 && !isComplete) setIsComplete(true);
          if (progress < 0.9 && isComplete) setIsComplete(false);

          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [isComplete]);

  if (isComplete) return null;

  return (
    <div
      ref={wrapperRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 2 }}
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.12} />
        <directionalLight position={[5, 5, 5]} intensity={0.6} />
        <directionalLight position={[-5, -3, -5]} intensity={0.3} color="#8b5cf6" />
        <pointLight position={[0, 2, 4]} intensity={0.4} color="#22d3ee" />
        <pointLight position={[-3, -2, 2]} intensity={0.25} color="#6366f1" />

        <Environment preset="night" />

        <Suspense fallback={null}>
          <HeroComposition />
        </Suspense>
      </Canvas>
    </div>
  );
}
