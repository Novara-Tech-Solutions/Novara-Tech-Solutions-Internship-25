import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Environment, MeshTransmissionMaterial, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

const Orb = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const { viewport } = useThree();
  
  // Responsive scale calculation
  const isMobile = viewport.width < 5;
  const baseScale = isMobile ? 1.5 : 2.2;

  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.getElapsedTime();
      // Breathing animation
      const breathing = 1 + Math.sin(time * 0.5) * 0.05;
      const currentScale = baseScale * breathing;
      meshRef.current.scale.set(currentScale, currentScale, currentScale);
      // Rotation
      meshRef.current.rotation.x = time * 0.1;
      meshRef.current.rotation.y = time * 0.15;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1, 2]} /> 
        {/* Using MeshPhysicalMaterial as a robust fallback/alternative to Transmission for single file stability */}
        <meshPhysicalMaterial 
          roughness={0.1}
          metalness={0.1}
          color="#00D4FF"
          emissive="#000000"
          transmission={0.9} // Glass effect
          thickness={1.5}    // Refraction depth
          ior={1.2}          // Index of Refraction
          transparent={true}
          opacity={1}
          clearcoat={1}
        />
      </mesh>
    </Float>
  );
};

const ParticleRing = () => {
  const count = 200;
  const { viewport } = useThree();
  const isMobile = viewport.width < 5;
  const radius = isMobile ? 3 : 4.5;

  const position = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = radius + Math.random() * 2;
      
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return pos;
  }, [radius]);

  const pointsRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.05;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={position}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#00D4FF"
        transparent
        opacity={0.6}
        sizeAttenuation={true}
      />
    </points>
  );
};

export const HeroScene: React.FC = () => {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} color="#00D4FF" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#0070F3" />
        
        <Orb />
        <ParticleRing />
        
        <Sparkles count={50} scale={10} size={2} speed={0.4} opacity={0.2} color="#0099CC" />
        
        <Environment preset="city" />
      </Canvas>
    </div>
  );
};