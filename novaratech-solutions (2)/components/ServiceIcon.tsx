import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Environment } from '@react-three/drei';
import * as THREE from 'three';

export type ServiceType = 'app' | 'web' | 'database' | 'saas' | 'ai';

const ServiceMesh: React.FC<{ type: ServiceType }> = ({ type }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHover] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      // Gentle rotation
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
      
      // Hover scale effect
      const targetScale = hovered ? 1.15 : 1;
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    }
  });

  const getGeometry = () => {
    switch (type) {
      case 'app': 
        // A sleek mobile phone shape - Larger
        return <boxGeometry args={[1.3, 2.4, 0.15]} />;
      case 'web': 
        // A floating interface plane - Larger
        return <planeGeometry args={[2.8, 1.8]} />;
      case 'database': 
        // Stacked cylinder/server - Larger
        return <cylinderGeometry args={[1.1, 1.1, 2.2, 32]} />;
      case 'saas': 
        // Infinite loop/Torus - Larger
        return <torusGeometry args={[1.1, 0.35, 16, 48]} />;
      case 'ai': 
        // Abstract geometric shape (Icosahedron) - Larger
        return <icosahedronGeometry args={[1.5, 0]} />;
      default: 
        return <sphereGeometry args={[1.4, 32, 32]} />;
    }
  };

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh 
        ref={meshRef} 
        onPointerOver={() => setHover(true)} 
        onPointerOut={() => setHover(false)}
      >
        {getGeometry()}
        <MeshDistortMaterial
          color={hovered ? "#00D4FF" : "#3399FF"} // Brighter base blue
          emissive={hovered ? "#004080" : "#001a33"} // Slight emissive glow always on
          emissiveIntensity={hovered ? 0.8 : 0.4} // Higher intensity
          roughness={0.1}
          metalness={0.6} // Reduced metalness slightly to show more color
          distort={hovered ? 0.3 : 0} 
          speed={3}
        />
      </mesh>
    </Float>
  );
};

export const ServiceIcon: React.FC<{ type: ServiceType }> = ({ type }) => {
  return (
    <div className="w-full h-56 rounded-xl overflow-hidden relative cursor-pointer group">
      {/* Enhanced Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-cyan/10 to-transparent opacity-60" />
      
      <Canvas camera={{ position: [0, 0, 3.8] }} gl={{ alpha: true, antialias: true }}>
         <ambientLight intensity={1.5} /> {/* Increased ambient light */}
         <directionalLight position={[5, 5, 5]} intensity={2} color="#ffffff" />
         <pointLight position={[-3, -3, 2]} color="#00D4FF" intensity={5} />
         
         <Environment preset="city" /> {/* Adds reflections to make it look less dark */}
         
         <ServiceMesh type={type} />
      </Canvas>
    </div>
  );
};