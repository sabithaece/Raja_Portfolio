import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';

function ParticleGroup() {
  const ref = useRef();
  const count = 900;
  
  const [positions] = useState(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 15; // x
      arr[i * 3 + 1] = (Math.random() - 0.5) * 15; // y
      arr[i * 3 + 2] = (Math.random() - 0.5) * 15; // z
    }
    return arr;
  });

  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMouse({
        x: (e.clientX / window.innerWidth) - 0.5,
        y: (e.clientY / window.innerHeight) - 0.5,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame((state, delta) => {
    if (ref.current) {
      // Slow rotation
      ref.current.rotation.x += delta * 0.02;
      ref.current.rotation.y += delta * 0.03;
      
      // Smooth parallax transition
      ref.current.position.x += (mouse.x * 1.5 - ref.current.position.x) * 0.05;
      ref.current.position.y += (-mouse.y * 1.5 - ref.current.position.y) * 0.05;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        color="#0ea5e9"
        sizeAttenuation={true}
        transparent
        opacity={0.45}
        depthWrite={false}
      />
    </points>
  );
}

function LineGrid() {
  const ref = useRef();
  const count = 40;
  
  const [positions] = useState(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 10;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 10;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return arr;
  });

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta * 0.01;
      ref.current.rotation.y -= delta * 0.02;
    }
  });

  return (
    <lineSegments ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <lineBasicMaterial
        color="#8b5cf6"
        transparent
        opacity={0.12}
        linewidth={1}
      />
    </lineSegments>
  );
}

export default function ParticlesBackground() {
  return (
    <div className="fixed inset-0 -z-50 w-full h-full bg-[#070913] overflow-hidden">
      {/* Dynamic Gradient Orbs */}
      <div className="absolute top-[-20%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-secondary/10 blur-[120px] pointer-events-none" />
      
      {/* 3D Canvas */}
      <div className="absolute inset-0 opacity-80">
        <Canvas
          camera={{ position: [0, 0, 6], fov: 60 }}
          gl={{ antialias: true }}
          style={{ pointerEvents: 'none' }}
        >
          <ambientLight intensity={0.5} />
          <ParticleGroup />
          <LineGrid />
        </Canvas>
      </div>
    </div>
  );
}
