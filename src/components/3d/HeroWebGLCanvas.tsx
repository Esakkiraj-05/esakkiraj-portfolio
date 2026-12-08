import React, { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Float, Center } from '@react-three/drei';
import { LanyardCard } from './LanyardCard';

interface HeroWebGLCanvasProps {
  themeColor: string;
  themeBg: string;
  isInView: boolean;
}

const HeroWebGLCanvas: React.FC<HeroWebGLCanvasProps> = ({ themeColor, themeBg, isInView }) => {
  const [isReady, setIsReady] = useState(false);

  return (
    <div className="relative w-full h-full">
      {!isReady && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#090D16]/75 backdrop-blur-md rounded-2xl">
          <div className="w-10 h-10 border-2 border-theme-border border-t-theme-primary rounded-full animate-spin mb-3" />
          <p className="font-mono text-xs uppercase tracking-widest text-slate-300">
            Loading 3D Credential...
          </p>
        </div>
      )}

      {/* Floating Interactive Instruction Hint */}
      <div className="absolute bottom-3 right-3 z-10 pointer-events-none hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-700/70 backdrop-blur-md text-[11px] font-mono text-slate-200">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
        <span>DRAG TO THROW • CLICK TO FLIP</span>
      </div>

      <Canvas
        frameloop={isInView ? 'always' : 'never'}
        camera={{ position: [0, 0.25, 8.6], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={() => setIsReady(true)}
        className="cursor-grab active:cursor-grabbing touch-none"
      >
        <Suspense fallback={null}>
          <ambientLight intensity={1.3} />
          <directionalLight position={[5, 8, 6]} intensity={2.0} color="#FFFFFF" />
          <directionalLight position={[-5, -4, 4]} intensity={0.8} color={themeColor} />
          <pointLight position={[0, 4, 3]} intensity={1.2} color={themeColor} />

          <Center position={[0, 0.1, 0]}>
            <Float
              speed={1.5}
              rotationIntensity={0.18}
              floatIntensity={0.25}
              floatingRange={[-0.04, 0.04]}
            >
              <LanyardCard themeColor={themeColor} themeBg={themeBg} />
            </Float>
          </Center>
        </Suspense>
      </Canvas>
    </div>
  );
};

export default HeroWebGLCanvas;
