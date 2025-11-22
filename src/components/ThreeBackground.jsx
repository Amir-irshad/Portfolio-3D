import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial, Stars } from '@react-three/drei';

const AnimatedSphere = (props) => {
  const mesh = useRef();

  useFrame((state) => {
    // Rotates the object slightly every frame
    mesh.current.rotation.x += 0.01;
    mesh.current.rotation.y += 0.01;
    
    // Makes the object float up and down slightly
    const t = state.clock.getElapsedTime();
    mesh.current.position.y = Math.sin(t / 1.5) / 2;
  });

  return (
    <Sphere visible args={[1, 100, 200]} scale={2} ref={mesh}>
      <MeshDistortMaterial
        color="#8352FD"
        attach="material"
        distort={0.5} // Strength of distortion
        speed={2} // Speed of distortion
        roughness={0}
      />
    </Sphere>
  );
};

const ThreeBackground = () => {
  return (
    <div className="h-screen w-full fixed top-0 left-0 -z-10">
      <Canvas>
        {/* Lights to see the object */}
        <ambientLight intensity={0.5} />
        <directionalLight position={[-2, 5, 2]} intensity={1} />
        
        {/* The Dynamic Object */}
        <AnimatedSphere />
        
        {/* Background Stars */}
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        
        {/* Mouse Controls (optional, allows user to rotate scene) */}
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  );
};

export default ThreeBackground;