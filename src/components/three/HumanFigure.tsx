import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import { MeshStandardMaterial, Vector3, Quaternion, DoubleSide } from 'three';
import type { Group } from 'three';

// Joint positions — divine human figure, floating, left arm reaching toward negative-x (center)
// Group origin = fingertip position. Body extends to positive-x.
const JOINTS: Record<string, [number, number, number]> = {
  fingertip: [0, 0, 0],
  hand:      [0.07, 0.02, 0],
  wrist:     [0.13, 0.04, 0],
  elbow:     [0.30, 0.14, 0],
  shoulder:  [0.52, 0.26, 0],
  neck:      [0.56, 0.50, 0],
  head:      [0.58, 0.66, 0],
  chest:     [0.56, 0.18, 0],
  hip:       [0.60, -0.06, 0],
  shoulderR: [0.64, 0.26, 0],
  elbowR:    [0.76, 0.10, 0],
  handR:     [0.84, -0.04, 0],
  kneeR:     [0.56, -0.32, 0],
  ankleR:    [0.53, -0.54, 0],
  kneeL:     [0.64, -0.30, 0],
  ankleL:    [0.67, -0.52, 0],
};

// Bone connections
const BONES: [string, string][] = [
  ['fingertip', 'hand'],
  ['hand', 'wrist'],
  ['wrist', 'elbow'],
  ['elbow', 'shoulder'],
  ['shoulder', 'neck'],
  ['neck', 'head'],
  ['shoulder', 'chest'],
  ['chest', 'hip'],
  ['shoulder', 'shoulderR'],
  ['shoulderR', 'elbowR'],
  ['elbowR', 'handR'],
  ['hip', 'kneeR'],
  ['kneeR', 'ankleR'],
  ['hip', 'kneeL'],
  ['kneeL', 'ankleL'],
];

const KEY_JOINTS = new Set(['head', 'shoulder', 'shoulderR', 'hip', 'elbow', 'kneeR', 'kneeL']);

function computeBone(start: [number, number, number], end: [number, number, number]) {
  const s = new Vector3(...start);
  const e = new Vector3(...end);
  const mid = s.clone().add(e).multiplyScalar(0.5);
  const length = s.distanceTo(e);
  const dir = e.clone().sub(s).normalize();
  const quat = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), dir);
  return { position: mid.toArray() as [number, number, number], length, quaternion: quat };
}

export function HumanFigure({ floatOffset = 0 }: { floatOffset: number }) {
  const groupRef = useRef<Group>(null);

  // Materials — warmer, more organic glow
  const boneMat = useMemo(() => new MeshStandardMaterial({
    color: 0x1a1020,
    emissive: 0xa78bfa,
    emissiveIntensity: 1.0,
    transparent: true,
    opacity: 0.5,
    side: DoubleSide,
  }), []);

  const jointMat = useMemo(() => new MeshStandardMaterial({
    color: 0x2a1a3e,
    emissive: 0xc4b5fd,
    emissiveIntensity: 1.6,
    transparent: true,
    opacity: 0.75,
  }), []);

  const headMat = useMemo(() => new MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xa78bfa,
    emissiveIntensity: 1.2,
    transparent: true,
    opacity: 0.45,
  }), []);

  const torsoMat = useMemo(() => new MeshStandardMaterial({
    color: 0x1a1020,
    emissive: 0x8b5cf6,
    emissiveIntensity: 0.6,
    transparent: true,
    opacity: 0.12,
    side: DoubleSide,
  }), []);

  // Pre-compute bone geometry data
  const boneData = useMemo(() =>
    BONES.map(([a, b]) => computeBone(JOINTS[a], JOINTS[b])), []
  );

  // Subtle float — slightly different rhythm than robot
  useFrame((state) => {
    if (groupRef.current) {
      const t = state.clock.elapsedTime;
      groupRef.current.position.y = Math.sin(t * 0.6 + floatOffset) * 0.025;
      groupRef.current.position.x = Math.cos(t * 0.4 + floatOffset) * 0.01;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Bones — thin capsule-like cylinders */}
      {boneData.map((bone, i) => (
        <mesh key={`bone-${i}`} position={bone.position} quaternion={bone.quaternion} material={boneMat}>
          <cylinderGeometry args={[0.01, 0.014, bone.length, 8]} />
        </mesh>
      ))}

      {/* Joint spheres */}
      {Object.entries(JOINTS).map(([name, pos]) => {
        if (name === 'head') return null;
        const size = KEY_JOINTS.has(name) ? 0.032 : 0.018;
        return (
          <mesh key={`joint-${name}`} position={pos} material={jointMat}>
            <sphereGeometry args={[size, 10, 10]} />
          </mesh>
        );
      })}

      {/* Head — smooth sphere for organic human look */}
      <mesh position={JOINTS.head} material={headMat}>
        <sphereGeometry args={[0.09, 16, 16]} />
      </mesh>

      {/* Torso volume */}
      <mesh position={[0.58, 0.06, 0]} material={torsoMat}>
        <capsuleGeometry args={[0.09, 0.22, 8, 12]} />
      </mesh>

      {/* Cape/robe hint — curved plane behind figure */}
      <mesh position={[0.7, 0.15, -0.05]} rotation={[0, 0.3, 0.1]}>
        <planeGeometry args={[0.4, 0.6, 4, 4]} />
        <meshStandardMaterial
          color={0x1a1020}
          emissive={0x8b5cf6}
          emissiveIntensity={0.5}
          transparent
          opacity={0.08}
          side={DoubleSide}
        />
      </mesh>

      {/* Particle aura — warm violet */}
      <Sparkles
        count={120}
        scale={[1.6, 1.5, 0.5]}
        size={1.5}
        speed={0.25}
        color="#a78bfa"
        position={[0.5, 0.0, 0]}
      />
    </group>
  );
}
