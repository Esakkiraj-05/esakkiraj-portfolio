import React, { Suspense, lazy, useState, useEffect, useRef } from 'react';
import { Box } from 'lucide-react';
import { FallbackCard } from './FallbackCard';

const HeroWebGLCanvas = lazy(() => import('./HeroWebGLCanvas'));

interface HeroSceneProps {
  themeColor: string;
  themeBg: string;
}

function checkWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export const HeroScene: React.FC<HeroSceneProps> = ({ themeColor, themeBg }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasWebGL, setHasWebGL] = useState<boolean>(false);
  const [enable3D, setEnable3D] = useState<boolean>(false);
  const [isInView, setIsInView] = useState<boolean>(true);

  useEffect(() => {
    setHasWebGL(typeof window !== 'undefined' && 'WebGLRenderingContext' in window);
  }, []);

  const handleLaunch3D = () => {
    if (checkWebGLSupport()) {
      setEnable3D(true);
    } else {
      setHasWebGL(false);
    }
  };

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label="Interactive QA Engineer credential card"
      className="relative w-full h-[520px] sm:h-[580px] lg:h-[640px] flex items-center justify-center"
    >
      {hasWebGL && enable3D ? (
        <Suspense fallback={<FallbackCard themeColor={themeColor} themeBg={themeBg} />}>
          <HeroWebGLCanvas themeColor={themeColor} themeBg={themeBg} isInView={isInView} />
        </Suspense>
      ) : (
        <div className="relative w-full h-full flex items-center justify-center">
          <FallbackCard themeColor={themeColor} themeBg={themeBg} />
          {hasWebGL && (
            <button
              type="button"
              onClick={handleLaunch3D}
              className="absolute top-2 right-2 z-30 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/90 hover:bg-slate-800 border border-slate-700 hover:border-theme-primary text-[11px] font-mono font-semibold text-slate-200 hover:text-white transition-all shadow-lg"
            >
              <Box className="w-3.5 h-3.5 text-theme-primary" aria-hidden="true" />
              <span>Launch 3D Physics</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};
