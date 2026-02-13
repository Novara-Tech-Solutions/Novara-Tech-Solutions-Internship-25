import React, { useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { Project } from '../types';

interface ProjectCubeProps {
  position: [number, number, number];
  project: Project;
  active: boolean;
  onClick: () => void;
}

const ProjectCube: React.FC<ProjectCubeProps> = ({ 
  position, 
  project, 
  active, 
  onClick 
}) => {
  const mesh = useRef<THREE.Mesh>(null);
  const [hovered, setHover] = useState(false);

  useFrame((state, delta) => {
    if (mesh.current) {
      // Rotation logic
      if (!active) {
        mesh.current.rotation.x += delta * 0.2;
        mesh.current.rotation.y += delta * 0.2;
      } else {
        // Face camera if active
        mesh.current.rotation.x = THREE.MathUtils.lerp(mesh.current.rotation.x, 0, delta * 2);
        mesh.current.rotation.y = THREE.MathUtils.lerp(mesh.current.rotation.y, 0, delta * 2);
      }
      
      // Scale logic
      const targetScale = active ? 1.5 : (hovered ? 1.2 : 1);
      mesh.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), delta * 4);
    }
  });

  return (
    <mesh
      ref={mesh}
      position={position}
      onClick={onClick}
      onPointerOver={() => setHover(true)}
      onPointerOut={() => setHover(false)}
    >
      <boxGeometry args={[1.5, 1.5, 1.5]} />
      <meshStandardMaterial
        color={active ? "#00D4FF" : "#1A1A1A"}
        emissive={active ? "#0070F3" : "#000000"}
        emissiveIntensity={active ? 0.5 : 0}
        metalness={0.8}
        roughness={0.2}
        wireframe={!active && !hovered}
      />
      {active && (
        <Html position={[0, -2, 0]} center className="pointer-events-none w-40 md:w-48 text-center z-10">
          <div className="bg-black/80 backdrop-blur-md border border-brand-cyan/30 p-2 rounded-lg shadow-lg shadow-brand-cyan/10">
            <h3 className="text-brand-cyan font-bold text-xs md:text-sm">{project.title}</h3>
            <p className="text-white text-[10px] md:text-xs">{project.stats}</p>
          </div>
        </Html>
      )}
    </mesh>
  );
};

const ProjectsGroup: React.FC<{ projects: Project[] }> = ({ projects }) => {
  const { viewport } = useThree();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  
  // Responsive Scale and Position
  // On small screens, scale down the whole group to fit the width
  const isMobile = viewport.width < 8;
  const scale = isMobile ? viewport.width / 10 : 1; 
  
  return (
    <group scale={[scale, scale, scale]}>
      {projects.map((project, i) => {
         // Arrange in a slight arc
         const x = (i - 1.5) * 3;
         return (
           <ProjectCube
             key={project.id}
             position={[x, 0, 0]}
             project={project}
             active={activeIndex === i}
             onClick={() => setActiveIndex(i === activeIndex ? null : i)}
           />
         );
      })}
    </group>
  )
}

export const ProjectShowcase: React.FC<{ projects: Project[] }> = ({ projects }) => {
  return (
    <div className="w-full h-[300px] md:h-[500px] relative touch-pan-y">
      <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#00D4FF" />
        <ProjectsGroup projects={projects} />
      </Canvas>
      <div className="absolute bottom-2 left-0 right-0 text-center text-gray-500 text-xs md:text-sm pointer-events-none">
        Tap a module to inspect
      </div>
    </div>
  );
};