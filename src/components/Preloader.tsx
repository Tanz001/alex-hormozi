import { useEffect, useRef, useState } from 'react';
import { gsap, MOTION, prefersReducedMotion } from '../lib/motion';

const SESSION_KEY = 'hmz_chalkboard_preloader_seen';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const lineRef = useRef<SVGPathElement | null>(null);
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (prefersReducedMotion()) return false;
    try {
      return !window.sessionStorage.getItem(SESSION_KEY);
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!visible) {
      onComplete();
      return;
    }

    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore storage errors
    }

    const root = rootRef.current;
    const line = lineRef.current;
    if (!root || !line) {
      setVisible(false);
      onComplete();
      return;
    }

    const ctx = gsap.context(() => {
      const words = root.querySelectorAll('.preloader-word');
      gsap.set(words, { yPercent: 115, opacity: 0 });
      gsap.set(line, { drawSVG: '0%' });

      const tl = gsap.timeline({
        onComplete: () => {
          setVisible(false);
          onComplete();
        },
      });

      tl.to(line, {
        drawSVG: '100%',
        duration: 0.55,
        ease: MOTION.easeChalk,
      })
        .to(
          words,
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.14,
            ease: MOTION.easeEntrance,
          },
          '-=0.2'
        )
        .to(
          root,
          {
            clipPath: 'inset(0% 0% 100% 0%)',
            duration: 0.85,
            ease: MOTION.easeEraser,
          },
          '+=0.15'
        );
    }, root);

    return () => ctx.revert();
  }, [visible, onComplete]);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#0E110F] px-6"
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
    >
      <div className="flex flex-wrap items-baseline justify-center gap-x-5 gap-y-2">
        {['Offers.', 'Leads.', 'Money.'].map((word) => (
          <span key={word} className="overflow-hidden inline-block">
            <span className="preloader-word inline-block font-display-tight text-[clamp(2.5rem,7vw,6.5rem)] leading-none text-[#F1EFE8]">
              {word}
            </span>
          </span>
        ))}
      </div>
      <svg
        viewBox="0 0 420 20"
        className="mt-4 h-5 w-[min(420px,80vw)]"
        fill="none"
        style={{ filter: 'url(#chalk-rough-soft)' }}
      >
        <path
          ref={lineRef}
          d="M6 12 Q110 4, 210 11 T414 9"
          stroke="#34D058"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
