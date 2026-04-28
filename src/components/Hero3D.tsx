import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, PerspectiveCamera, Stars, Text, Environment } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';
import { motion } from 'motion/react';

function GeometricObject() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
    meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1}>
      <mesh ref={meshRef}>
        <torusKnotGeometry args={[1, 0.3, 200, 32]} />
        <MeshDistortMaterial
          color="#ffffff"
          speed={3}
          distort={0.4}
          radius={1}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>
    </Float>
  );
}

export default function Hero3D() {
  return (
    <div id="hero" className="relative h-screen w-full bg-luxury-black overflow-hidden">
      <Canvas className="absolute inset-0 z-0">
        <PerspectiveCamera makeDefault position={[0, 0, 5]} />
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#ffffff" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#4444ff" />
        
        <GeometricObject />
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        
        <Environment preset="city" />
      </Canvas>

      <div className="relative z-10 h-full flex items-center px-16">
        {/* Background Ambient Glows */}
        <div className="ambient-blue" />
        <div className="ambient-purple" />

        {/* Left Info Pane (Frosted Glass) */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="w-full md:w-1/3 flex flex-col gap-6 z-10"
        >
          <div className="p-8 rounded-2xl glass">
            <p className="text-[9px] uppercase tracking-[0.3em] text-white/50 mb-2 font-display">Propulsion System</p>
            <h2 className="text-3xl font-light tracking-tight text-white">
              Hyper-Electric <span className="text-white/40 italic font-serif">V2</span>
            </h2>
            <div className="mt-4 h-px w-full bg-gradient-to-r from-white/20 to-transparent"></div>
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div>
                <p className="text-2xl font-light font-display">1,850 <span className="text-[10px] uppercase opacity-40">HP</span></p>
                <p className="text-[8px] uppercase tracking-widest opacity-30">Peak Output</p>
              </div>
              <div>
                <p className="text-2xl font-light font-display">1.82 <span className="text-[10px] uppercase opacity-40">SEC</span></p>
                <p className="text-[8px] uppercase tracking-widest opacity-30">0-60 MPH</p>
              </div>
            </div>
          </div>
          
          <div className="p-8 rounded-2xl glass">
            <p className="text-[9px] uppercase tracking-[0.3em] text-white/50 mb-2 font-display">Active Aerodynamics</p>
            <p className="text-xs leading-relaxed opacity-60 font-light">
              Precise airflow management synchronized with real-time telemetry, ensuring maximum stability at supersonic thresholds.
            </p>
          </div>
        </motion.div>

        {/* Hero Center Typography */}
        <div className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none">
          <motion.h1 
            initial={{ opacity: 0, scale: 1.2 }}
            animate={{ opacity: 0.03, scale: 1 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="text-[20vw] font-black tracking-[-0.05em] uppercase text-white leading-none"
          >
            AETERNA
          </motion.h1>
        </div>

        {/* Right Side Vertical Detail */}
        <div className="ml-auto flex flex-col items-center justify-center gap-12 z-10 opacity-30">
          <div className="w-px h-24 bg-white/40"></div>
          <span className="vertical-rl transform rotate-180 text-[10px] uppercase tracking-[0.5em] font-light whitespace-nowrap [writing-mode:vertical-rl]">
            SCROLL TO DISCOVER
          </span>
          <div className="w-px h-24 bg-white/40"></div>
        </div>
      </div>

      {/* Decorative overlays */}
      <div className="absolute inset-0 pointer-events-none border-[1px] border-white/5 m-8 rounded-2xl" />
      <div className="absolute top-12 left-12 flex gap-8 z-20">
         <div className="flex flex-col gap-1">
            <span className="text-[8px] text-white/20 tracking-tighter">LAT: 40.7128</span>
            <span className="text-[8px] text-white/20 tracking-tighter">LONG: -74.0060</span>
         </div>
      </div>
    </div>
  );
}
