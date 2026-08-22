import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Float, Text } from '@react-three/drei';
import * as THREE from 'three';
import { WebGLFallback } from './WebGLFallback';

// 3D Desert Mesh Component
function DesertMesh() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.z = Math.sin(clock.getElapsedTime() * 0.1) * 0.02;
    }
  });

  return (
    <group position={[0, -2, 0]}>
      {/* Salt Desert White Plane */}
      <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[60, 60, 40, 40]} />
        <meshStandardMaterial
          color="#E2E8F0"
          roughness={0.2}
          metalness={0.1}
          wireframe={false}
        />
      </mesh>

      {/* Futuristic Cyber AI Grid Overlay */}
      <gridHelper args={[60, 30, '#00F2FE', '#1E293B']} position={[0, 0.05, 0]} />
    </group>
  );
}

// Glowing Horizon Sun / Moon Sphere
function GlowingSun() {
  return (
    <group position={[0, 4, -18]}>
      <mesh>
        <sphereGeometry args={[4.5, 32, 32]} />
        <meshBasicMaterial color="#00F2FE" />
      </mesh>
      {/* Sun Glow Ring */}
      <mesh scale={[1.2, 1.2, 1.2]}>
        <sphereGeometry args={[4.5, 32, 32]} />
        <meshBasicMaterial color="#FF5E7E" transparent opacity={0.25} />
      </mesh>
    </group>
  );
}

// Floating AI Data Nodes in 3D
function FloatingNodes() {
  const nodes = [
    { pos: [-6, 1, -2], label: 'Dhordo (91% Load)', color: '#EF4444' },
    { pos: [5, 2, -4], label: 'Hodka (42% Load)', color: '#10B981' },
    { pos: [-2, 3, -8], label: 'Nirona (29% Load)', color: '#00F2FE' },
    { pos: [7, 0.5, 2], label: 'Khavda (36% Load)', color: '#E2B857' }
  ];

  return (
    <group>
      {nodes.map((node, i) => (
        <Float key={i} speed={2} rotationIntensity={0.5} floatIntensity={1}>
          <group position={node.pos as [number, number, number]}>
            <mesh>
              <sphereGeometry args={[0.35, 16, 16]} />
              <meshStandardMaterial color={node.color} emissive={node.color} emissiveIntensity={0.8} />
            </mesh>
            <Text
              position={[0, 0.7, 0]}
              fontSize={0.35}
              color="#FFFFFF"
              anchorX="center"
              anchorY="middle"
            >
              {node.label}
            </Text>
          </group>
        </Float>
      ))}
    </group>
  );
}

// Inner Scene Component
function SceneContent() {
  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[10, 15, 10]} intensity={1.2} color="#F8FAFC" />
      <pointLight position={[0, 5, -10]} intensity={2} color="#00F2FE" />

      <Stars radius={50} depth={50} count={2500} factor={4} saturation={0} fade speed={1.5} />
      
      <GlowingSun />
      <DesertMesh />
      <FloatingNodes />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        maxPolarAngle={Math.PI / 2.2}
        minPolarAngle={Math.PI / 3.5}
        autoRotate
        autoRotateSpeed={0.8}
      />
    </>
  );
}

// Error Boundary & Canvas Container
export const RannDesertScene: React.FC = () => {
  const [hasWebGLError, setHasWebGLError] = useState<boolean>(false);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) {
        setHasWebGLError(true);
      }
    } catch {
      setHasWebGLError(true);
    }
  }, []);

  if (hasWebGLError) {
    return <WebGLFallback />;
  }

  return (
    <div className="relative w-full h-[520px] md:h-[620px] rounded-3xl overflow-hidden border border-slate-800 bg-slate-950 shadow-2xl">
      <Canvas
        camera={{ position: [0, 5, 14], fov: 50 }}
        onError={() => setHasWebGLError(true)}
      >
        <SceneContent />
      </Canvas>

      {/* Overlay Badge */}
      <div className="absolute top-4 left-4 z-10 px-3.5 py-1.5 rounded-full bg-slate-900/80 backdrop-blur-md border border-cyan-500/30 text-cyan-300 text-xs font-semibold flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
        Live 3D Rann Environment
      </div>
    </div>
  );
};
