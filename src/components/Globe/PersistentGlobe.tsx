import { useEffect, useRef, useState } from 'react';
import type { ThemeMode } from '../../hooks/useTheme';
import {
  createGlobeSceneController,
  type GlobeSceneController,
} from './GlobeScene';

interface PersistentGlobeProps {
  theme: ThemeMode;
  reducedMotion: boolean;
  scrollProgressRef: React.RefObject<number>;
}

function StaticGlobeFallback({ theme }: { theme: ThemeMode }) {
  const isDark = theme === 'dark';
  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden flex items-center justify-end"
      style={{
        backgroundColor: isDark ? '#17120F' : '#F3EDE3',
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 600 600"
        className="w-[82vw] max-w-[740px] h-auto opacity-35 translate-x-[14%]"
        fill="none"
      >
        <circle
          cx="300"
          cy="300"
          r="220"
          stroke={isDark ? '#B87950' : '#A86640'}
          strokeWidth="1.2"
          strokeDasharray="4 6"
        />
        <ellipse
          cx="300"
          cy="300"
          rx="220"
          ry="84"
          stroke={isDark ? '#E7C89C' : '#8F5234'}
          strokeWidth="1"
          transform="rotate(-24 300 300)"
        />
        <ellipse
          cx="300"
          cy="300"
          rx="220"
          ry="84"
          stroke={isDark ? '#B87950' : '#A86640'}
          strokeWidth="1"
          transform="rotate(32 300 300)"
        />
        <ellipse
          cx="300"
          cy="300"
          rx="110"
          ry="220"
          stroke={isDark ? '#B6A598' : '#76685C'}
          strokeWidth="0.9"
        />
        <circle cx="170" cy="195" r="7" fill={isDark ? '#B87950' : '#A86640'} />
        <circle cx="415" cy="175" r="9" fill={isDark ? '#E7C89C' : '#8F5234'} />
        <circle cx="330" cy="390" r="8" fill={isDark ? '#B87950' : '#A86640'} />
        <circle cx="235" cy="325" r="6" fill={isDark ? '#E7C89C' : '#8F5234'} />
        <circle cx="465" cy="315" r="7" fill={isDark ? '#B87950' : '#A86640'} />
        <line
          x1="170"
          y1="195"
          x2="415"
          y2="175"
          stroke={isDark ? '#B87950' : '#A86640'}
          strokeWidth="1"
        />
        <line
          x1="415"
          y1="175"
          x2="465"
          y2="315"
          stroke={isDark ? '#E7C89C' : '#8F5234'}
          strokeWidth="1"
        />
        <line
          x1="235"
          y1="325"
          x2="330"
          y2="390"
          stroke={isDark ? '#B87950' : '#A86640'}
          strokeWidth="1"
        />
        <line
          x1="170"
          y1="195"
          x2="235"
          y2="325"
          stroke={isDark ? '#E7C89C' : '#8F5234'}
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}

export function PersistentGlobe({
  theme,
  reducedMotion,
  scrollProgressRef,
}: PersistentGlobeProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<GlobeSceneController | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    const mountEl = mountRef.current;
    if (!mountEl) return;

    try {
      const testCanvas = document.createElement('canvas');
      const gl =
        testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
      if (!gl) {
        setWebglUnavailable(true);
        return;
      }
    } catch {
      setWebglUnavailable(true);
      return;
    }

    let controller: GlobeSceneController | null = null;
    try {
      controller = createGlobeSceneController(mountEl, {
        initialTheme: theme,
        initialReducedMotion: reducedMotion,
        scrollProgressRef,
        onContextLostChange: (lost) => {
          setWebglUnavailable(lost);
        },
      });
      controllerRef.current = controller;
    } catch {
      setWebglUnavailable(true);
    }

    return () => {
      controller?.dispose();
      controllerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    controllerRef.current?.updateTheme(theme);
  }, [theme]);

  useEffect(() => {
    controllerRef.current?.setReducedMotion(reducedMotion);
  }, [reducedMotion]);

  if (webglUnavailable) {
    return <StaticGlobeFallback theme={theme} />;
  }

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden="true"
    />
  );
}
