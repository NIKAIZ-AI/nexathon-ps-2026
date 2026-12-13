import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  loadGraphicsQuality,
  saveGraphicsQuality,
  type GraphicsQuality,
} from '../utils/portalLogic';
import { useMotionPreferences } from './MotionPreferences';

interface GraphicsQualityContextValue {
  quality: GraphicsQuality;
  setQuality: (next: GraphicsQuality) => void;
  effectiveQuality: GraphicsQuality;
  particleScale: number;
  maxPixelRatio: number;
}

const GraphicsQualityContext = createContext<GraphicsQualityContextValue | null>(
  null,
);

export function GraphicsQualityProvider({ children }: { children: ReactNode }) {
  const { prefersReducedMotion } = useMotionPreferences();
  const [quality, setQualityState] = useState<GraphicsQuality>(() =>
    typeof window !== 'undefined' ? loadGraphicsQuality() : 'balanced',
  );

  const setQuality = (next: GraphicsQuality) => {
    setQualityState(next);
    saveGraphicsQuality(next);
  };

  const value = useMemo<GraphicsQualityContextValue>(() => {
    const effectiveQuality: GraphicsQuality = prefersReducedMotion
      ? 'performance'
      : quality;

    const particleScale =
      effectiveQuality === 'cinematic'
        ? 1.5
        : effectiveQuality === 'balanced'
          ? 1.0
          : 0.45;

    const maxPixelRatio =
      effectiveQuality === 'cinematic'
        ? 2
        : effectiveQuality === 'balanced'
          ? 1.5
          : 1;

    return {
      quality,
      setQuality,
      effectiveQuality,
      particleScale,
      maxPixelRatio,
    };
  }, [quality, prefersReducedMotion]);

  return (
    <GraphicsQualityContext.Provider value={value}>
      {children}
    </GraphicsQualityContext.Provider>
  );
}

export function useGraphicsQuality(): GraphicsQualityContextValue {
  const ctx = useContext(GraphicsQualityContext);
  if (!ctx) {
    throw new Error(
      'useGraphicsQuality must be used within GraphicsQualityProvider',
    );
  }
  return ctx;
}
