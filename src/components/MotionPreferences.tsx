import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type MotionMode = 'auto' | 'full' | 'reduced';

interface MotionContextValue {
  mode: MotionMode;
  prefersReducedMotion: boolean;
  setMode: (next: MotionMode) => void;
  toggleReducedMotion: () => void;
}

const STORAGE_KEY = 'nexathon_2026_motion_mode_v1';

const MotionContext = createContext<MotionContextValue | null>(null);

function readStoredMode(): MotionMode {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === 'full' || raw === 'reduced' || raw === 'auto') {
      return raw;
    }
  } catch {
    // ignore storage restrictions
  }
  return 'auto';
}

export function MotionPreferencesProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<MotionMode>(() =>
    typeof window !== 'undefined' ? readStoredMode() : 'auto',
  );
  const [osReduced, setOsReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setOsReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const prefersReducedMotion =
    mode === 'reduced' ? true : mode === 'full' ? false : osReduced;

  useEffect(() => {
    const root = document.documentElement;
    if (prefersReducedMotion) {
      root.setAttribute('data-motion', 'reduced');
      root.classList.remove('smooth-scroll-enabled');
    } else {
      root.setAttribute('data-motion', 'full');
      root.classList.add('smooth-scroll-enabled');
    }
  }, [prefersReducedMotion]);

  const setMode = (next: MotionMode) => {
    setModeState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  };

  const toggleReducedMotion = () => {
    setMode(prefersReducedMotion ? 'full' : 'reduced');
  };

  const value = useMemo(
    () => ({
      mode,
      prefersReducedMotion,
      setMode,
      toggleReducedMotion,
    }),
    [mode, prefersReducedMotion],
  );

  return (
    <MotionContext.Provider value={value}>
      {children}
    </MotionContext.Provider>
  );
}

export function useMotionPreferences(): MotionContextValue {
  const ctx = useContext(MotionContext);
  if (!ctx) {
    throw new Error(
      'useMotionPreferences must be used within MotionPreferencesProvider',
    );
  }
  return ctx;
}
