import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import { ScrollingTorus } from './ScrollingTorus';

export function TorusScene() {
  return (
    <div
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
    >
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        {/* Lighting */}
        <ambientLight intensity={0.15} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} />
        <directionalLight position={[-5, -3, -5]} intensity={0.4} color="#8b5cf6" />
        <pointLight position={[0, 2, 4]} intensity={0.5} color="#22d3ee" />
        <pointLight position={[-3, -2, 2]} intensity={0.3} color="#6366f1" />

        {/* HDR environment for reflections */}
        <Environment preset="night" />

        {/* The torus knot */}
        <ScrollingTorus />
      </Canvas>
    </div>
  );
}
