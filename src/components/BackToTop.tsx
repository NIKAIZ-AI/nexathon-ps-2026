import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useMotionPreferences } from './MotionPreferences';

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const { prefersReducedMotion } = useMotionPreferences();

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'instant' : 'smooth' })}
      aria-label="Back to top"
      className="no-print fixed right-5 bottom-5 z-30 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#8B5CF6]/55 bg-[#0D0B14]/95 text-[#FFFFFF] shadow-lg transition-transform hover:-translate-y-0.5 hover:border-[#B794F6]"
    >
      <ArrowUp className="h-4 w-4 text-[#B794F6]" />
    </button>
  );
}
