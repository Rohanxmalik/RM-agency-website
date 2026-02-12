import { forwardRef, useImperativeHandle, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import type { PointLight, Mesh, MeshBasicMaterial } from 'three';

export interface GapEnergyHandle {
  setIntensity: (v: number) => void;
}

export const GapEnergy = forwardRef<GapEnergyHandle>(function GapEnergy(_props, ref) {
  const lightRef = useRef<PointLight>(null);
  const coreRef = useRef<Mesh>(null);
  const intensityRef = useRef(0);

  useImperativeHandle(ref, () => ({
    setIntensity: (v: number) => {
      intensityRef.current = v;
    },
  }));

  useFrame(() => {
    const intensity = intensityRef.current;

    if (lightRef.current) {
      lightRef.current.intensity = intensity * 5;
    }

    if (coreRef.current) {
      coreRef.current.scale.setScalar(0.02 + intensity * 0.2);
      coreRef.current.visible = intensity > 0.05;
      (coreRef.current.material as MeshBasicMaterial).opacity = Math.min(intensity * 1.5, 0.9);
    }
  });

  return (
    <>
      <Sparkles
        count={150}
        scale={1.5}
        size={3}
        speed={0.8}
        color="#6366f1"
      />
      <pointLight
        ref={lightRef}
        color="#22d3ee"
        intensity={0}
        distance={6}
        decay={2}
      />
      <mesh ref={coreRef}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0} />
      </mesh>
    </>
  );
});
