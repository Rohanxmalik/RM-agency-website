import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import { MeshStandardMaterial, Vector3, Quaternion, DoubleSide } from 'three';
import type { Group } from 'three';

// Joint positions — robot seated, right arm reaching toward positive-x (center)
// Group origin = fingertip position. Body extends to negative-x.
const JOINTS: Record<string, [number, number, number]> = {
  fingertip: [0, 0, 0],
  hand:      [-0.07, 0.01, 0],
  wrist:     [-0.13, 0.02, 0],
  elbow:     [-0.32, 0.10, 0],
  shoulder:  [-0.56, 0.18, 0],
  neck:      [-0.60, 0.44, 0],
  head:      [-0.62, 0.58, 0],
  chest:     [-0.60, 0.10, 0],
  hip:       [-0.65, -0.14, 0],
  shoulderL: [-0.68, 0.18, 0],
  elbowL:    [-0.82, -0.02, 0],
  handL:     [-0.90, -0.18, 0],
  kneeR:     [-0.50, -0.40, 0],
  ankleR:    [-0.42, -0.62, 0],
  kneeL:     [-0.76, -0.40, 0],
  ankleL:    [-0.82, -0.62, 0],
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
  ['shoulder', 'shoulderL'],
  ['shoulderL', 'elbowL'],
  ['elbowL', 'handL'],
  ['hip', 'kneeR'],
  ['kneeR', 'ankleR'],
  ['hip', 'kneeL'],
  ['kneeL', 'ankleL'],
];

// Key joints get larger spheres
const KEY_JOINTS = new Set(['head', 'shoulder', 'shoulderL', 'hip', 'elbow', 'kneeR', 'kneeL']);

function computeBone(start: [number, number, number], end: [number, number, number]) {
  const s = new Vector3(...start);
  const e = new Vector3(...end);
  const mid = s.clone().add(e).multiplyScalar(0.5);
  const length = s.distanceTo(e);
  const dir = e.clone().sub(s).normalize();
  const quat = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), dir);
  return { position: mid.toArray() as [number, number, number], length, quaternion: quat };
}

export function RobotFigure({ floatOffset = 0 }: { floatOffset: number }) {
  const groupRef = useRef<Group>(null);

  // Materials
  const boneMat = useMemo(() => new MeshStandardMaterial({
    color: 0x0a0a2e,
    emissive: 0x22d3ee,
    emissiveIntensity: 1.2,
    transparent: true,
    opacity: 0.6,
    side: DoubleSide,
  }), []);

  const jointMat = useMemo(() => new MeshStandardMaterial({
    color: 0x1a1a3e,
    emissive: 0x6366f1,
    emissiveIntensity: 1.8,
    transparent: true,
    opacity: 0.8,
  }), []);

  const headMat = useMemo(() => new MeshStandardMaterial({
    color: 0x0a0a2e,
    emissive: 0x22d3ee,
    emissiveIntensity: 1.5,
    transparent: true,
    opacity: 0.5,
    wireframe: true,
  }), []);

  const torsoMat = useMemo(() => new MeshStandardMaterial({
    color: 0x0a0a2e,
    emissive: 0x6366f1,
    emissiveIntensity: 0.8,
    transparent: true,
    opacity: 0.15,
    side: DoubleSide,
  }), []);

  // Pre-compute bone geometry data
  const boneData = useMemo(() =>
    BONES.map(([a, b]) => computeBone(JOINTS[a], JOINTS[b])), []
  );

  // Subtle float
  useFrame((state) => {
    if (groupRef.current) {
      const t = state.clock.elapsedTime;
      groupRef.current.position.y = Math.sin(t * 0.7 + floatOffset) * 0.02;
      groupRef.current.position.x = Math.sin(t * 0.5 + floatOffset) * 0.008;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Bones — thin cylinders */}
      {boneData.map((bone, i) => (
        <mesh key={`bone-${i}`} position={bone.position} quaternion={bone.quaternion} material={boneMat}>
          <cylinderGeometry args={[0.012, 0.012, bone.length, 6]} />
        </mesh>
      ))}

      {/* Joint spheres */}
      {Object.entries(JOINTS).map(([name, pos]) => {
        if (name === 'head') return null; // rendered separately
        const size = KEY_JOINTS.has(name) ? 0.035 : 0.02;
        return (
          <mesh key={`joint-${name}`} position={pos} material={jointMat}>
            <sphereGeometry args={[size, 8, 8]} />
          </mesh>
        );
      })}

      {/* Head — octahedron for angular robot look */}
      <mesh position={JOINTS.head} material={headMat}>
        <octahedronGeometry args={[0.09, 1]} />
      </mesh>

      {/* Torso volume — semi-transparent box */}
      <mesh position={[-0.62, 0.02, 0]} material={torsoMat}>
        <boxGeometry args={[0.18, 0.35, 0.08]} />
      </mesh>

      {/* Mechanical joint rings (torus) at elbow and knees */}
      {(['elbow', 'kneeR', 'kneeL'] as const).map((j) => (
        <mesh key={`ring-${j}`} position={JOINTS[j]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.03, 0.006, 8, 12]} />
          <meshStandardMaterial emissive={0x22d3ee} emissiveIntensity={2} transparent opacity={0.7} />
        </mesh>
      ))}

      {/* Particle aura */}
      <Sparkles
        count={120}
        scale={[1.8, 1.6, 0.5]}
        size={1.8}
        speed={0.3}
        color="#22d3ee"
        position={[-0.55, -0.05, 0]}
      />
    </group>
  );
}
