import {
  useEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type ReactNode,
} from 'react';
import { useMotionPreferences } from './MotionPreferences';

interface MagneticPrimaryButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  className?: string;
}

export function MagneticPrimaryButton({
  children,
  className = '',
  disabled,
  onClick,
  ...rest
}: MagneticPrimaryButtonProps) {
  const { prefersReducedMotion } = useMotionPreferences();
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [ripple, setRipple] = useState<{ x: number; y: number; key: number } | null>(
    null,
  );
  const isFinePointerRef = useRef(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      isFinePointerRef.current = window.matchMedia('(pointer: fine)').matches;
    }
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (
      prefersReducedMotion ||
      disabled ||
      !isFinePointerRef.current ||
      e.pointerType !== 'mouse'
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 12;
    setOffset({
      x: Math.max(-6, Math.min(6, dx)),
      y: Math.max(-6, Math.min(6, dy)),
    });
  };

  const handlePointerLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!prefersReducedMotion && !disabled) {
      const rect = e.currentTarget.getBoundingClientRect();
      setRipple({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        key: Date.now(),
      });
      window.setTimeout(() => setRipple(null), 450);
    }
    onClick?.(e);
  };

  return (
    <button
      {...rest}
      disabled={disabled}
      onClick={handleClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform:
          prefersReducedMotion || disabled
            ? undefined
            : `translate3d(${offset.x}px, ${offset.y}px, 0)`,
      }}
      className={`btn-primary-sweep inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    >
      {ripple && (
        <span
          key={ripple.key}
          aria-hidden="true"
          className="pointer-events-none absolute h-24 w-24 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-white/30"
          style={{ left: ripple.x, top: ripple.y }}
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </button>
  );
}

interface RevealSectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

export function RevealSection({
  children,
  className = '',
  id,
}: RevealSectionProps) {
  const { prefersReducedMotion } = useMotionPreferences();
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section || prefersReducedMotion || typeof IntersectionObserver === 'undefined') return;

    const marked = Array.from(section.querySelectorAll<HTMLElement>('[data-reveal]'));
    const candidates = marked.length
      ? marked
      : Array.from(section.children).filter((child): child is HTMLElement => child instanceof HTMLElement);
    const targets = candidates.filter((target) => target.getBoundingClientRect().top >= window.innerHeight);
    if (!targets.length) return;

    const observer = new IntersectionObserver((entries) => {
      let index = 0;
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting || !(target instanceof HTMLElement)) continue;
        target.style.setProperty('--reveal-delay', `${Math.min(index++, 3) * 55}ms`);
        target.dataset.revealState = 'shown';
        observer.unobserve(target);
      }
    });

    for (const target of targets) {
      target.dataset.revealState = 'waiting';
      observer.observe(target);
    }

    return () => {
      observer.disconnect();
      for (const target of targets) {
        delete target.dataset.revealState;
        target.style.removeProperty('--reveal-delay');
      }
    };
  }, [prefersReducedMotion]);

  return (
    <section ref={ref} id={id} className={className}>
      {children}
    </section>
  );
}

export function AnimatedCounter({
  value,
  durationMs = 900,
}: {
  value: number;
  durationMs?: number;
}) {
  const { prefersReducedMotion } = useMotionPreferences();
  const [display, setDisplay] = useState<number>(value);
  const elRef = useRef<HTMLSpanElement | null>(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      setDisplay(value);
      return;
    }

    const el = elRef.current;
    if (!el) return;

    const runCount = () => {
      if (animatedRef.current) return;
      animatedRef.current = true;
      const start = performance.now();
      const step = (now: number) => {
        const progress = Math.max(0, Math.min(1, (now - start) / durationMs));
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplay(Math.round(eased * value));
        if (progress < 1) {
          requestAnimationFrame(step);
        }
      };
      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          runCount();
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, [value, durationMs, prefersReducedMotion]);

  return (
    <span ref={elRef} className="tabular-nums">
      {display}
    </span>
  );
}
