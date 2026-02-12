import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { MathUtils } from 'three';
import type { Group } from 'three';
import { interpolateKeyframes } from '@/lib/three-utils';
import { RobotFigure } from './RobotFigure';
import { HumanFigure } from './HumanFigure';
import { GapEnergy } from './GapEnergy';
import type { GapEnergyHandle } from './GapEnergy';

/**
 * Orchestrates the two holographic figures and gap energy, driven by hero scroll progress.
 * Robot on the left, Human on the right — "Creation of Adam" composition.
 */
export function HeroComposition() {
  const robotRef = useRef<Group>(null);
  const humanRef = useRef<Group>(null);
  const energyGroupRef = useRef<Group>(null);
  const energyHandleRef = useRef<GapEnergyHandle>(null);
  const scrollRef = useRef(0);
  const smoothRef = useRef(0);
  const energyIntensityRef = useRef(0);
  const { camera } = useThree();

  const baseCameraZ = 5;

  useEffect(() => {
    const onScroll = () => {
      scrollRef.current = Math.min(Math.max(window.scrollY / window.innerHeight, 0), 1);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useFrame((state, delta) => {
    smoothRef.current = MathUtils.lerp(smoothRef.current, scrollRef.current, delta * 4);
    const t = smoothRef.current;
    const time = state.clock.elapsedTime;

    // --- Robot figure (left side, reaching right) ---
    if (robotRef.current) {
      const rx = interpolateKeyframes(t, [
        [0.00, -2.5],
        [0.05, -0.85],
        [0.30, -0.78],
        [0.40, -0.85],
        [0.55, -2.5],
        [0.70, -5.0],
        [1.00, -10.0],
      ]);
      const ry = interpolateKeyframes(t, [
        [0.00, -0.1],
        [0.05, 0.0],
        [0.30, 0.0],
        [0.50, 0.0],
        [0.70, -0.2],
        [1.00, -0.4],
      ]);
      const rScale = interpolateKeyframes(t, [
        [0.00, 0.6],
        [0.05, 1.0],
        [0.30, 1.0],
        [0.50, 1.1],
        [0.70, 1.6],
        [1.00, 2.5],
      ]);

      robotRef.current.position.set(rx, ry, 0);
      robotRef.current.scale.setScalar(rScale);

      // Vibration during energy build phase
      if (t > 0.30 && t < 0.55) {
        const vibration = ((t - 0.30) / 0.25) * 0.025;
        robotRef.current.position.x += Math.sin(time * 28) * vibration;
        robotRef.current.position.y += Math.cos(time * 22) * vibration;
      }
    }

    // --- Human figure (right side, reaching left) ---
    if (humanRef.current) {
      const hx = interpolateKeyframes(t, [
        [0.00, 2.5],
        [0.05, 0.85],
        [0.30, 0.78],
        [0.40, 0.85],
        [0.55, 2.5],
        [0.70, 5.0],
        [1.00, 10.0],
      ]);
      const hy = interpolateKeyframes(t, [
        [0.00, 0.1],
        [0.05, 0.0],
        [0.30, 0.0],
        [0.50, 0.0],
        [0.70, 0.2],
        [1.00, 0.4],
      ]);
      const hScale = interpolateKeyframes(t, [
        [0.00, 0.6],
        [0.05, 1.0],
        [0.30, 1.0],
        [0.50, 1.1],
        [0.70, 1.6],
        [1.00, 2.5],
      ]);

      humanRef.current.position.set(hx, hy, 0);
      humanRef.current.scale.setScalar(hScale);

      // Vibration
      if (t > 0.30 && t < 0.55) {
        const vibration = ((t - 0.30) / 0.25) * 0.025;
        humanRef.current.position.x += Math.sin(time * 28 + 1) * vibration;
        humanRef.current.position.y += Math.cos(time * 22 + 1) * vibration;
      }
    }

    // --- Energy intensity ---
    const targetEnergy = interpolateKeyframes(t, [
      [0.00, 0.0],
      [0.05, 0.08],
      [0.30, 0.12],
      [0.40, 0.4],
      [0.50, 0.85],
      [0.55, 1.0],
      [0.65, 0.5],
      [0.80, 0.08],
      [1.00, 0.0],
    ]);
    energyIntensityRef.current = MathUtils.lerp(
      energyIntensityRef.current,
      targetEnergy,
      delta * 6
    );

    if (energyHandleRef.current) {
      energyHandleRef.current.setIntensity(energyIntensityRef.current);
    }

    // Position energy at midpoint between figures
    if (energyGroupRef.current && robotRef.current && humanRef.current) {
      energyGroupRef.current.position.set(
        (robotRef.current.position.x + humanRef.current.position.x) / 2,
        (robotRef.current.position.y + humanRef.current.position.y) / 2,
        0
      );
    }

    // --- Camera push during bang ---
    const cameraZ = interpolateKeyframes(t, [
      [0.00, baseCameraZ],
      [0.40, baseCameraZ],
      [0.55, baseCameraZ - 1.8],
      [0.70, baseCameraZ - 1.0],
      [1.00, baseCameraZ],
    ]);
    camera.position.z = cameraZ;
  });

  return (
    <>
      <group ref={robotRef}>
        <RobotFigure floatOffset={0} />
      </group>
      <group ref={humanRef}>
        <HumanFigure floatOffset={1.5} />
      </group>
      <group ref={energyGroupRef}>
        <GapEnergy ref={energyHandleRef} />
      </group>
    </>
  );
}
