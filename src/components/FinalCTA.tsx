import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { ArrowRight } from 'lucide-react';
import { SITE_LINKS } from '../data/content';
import { gsap, isTouchDevice, MOTION, prefersReducedMotion } from '../lib/motion';

export function FinalCTA() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const btnRef = useRef<HTMLAnchorElement | null>(null);
  const arrowPathRef = useRef<SVGPathElement | null>(null);
  const arrowHeadRef = useRef<SVGPathElement | null>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const btn = btnRef.current;
      if (!section) return;

      if (prefersReducedMotion()) {
        if (arrowPathRef.current) gsap.set(arrowPathRef.current, { drawSVG: '100%' });
        if (arrowHeadRef.current) gsap.set(arrowHeadRef.current, { drawSVG: '100%' });
        return;
      }

      if (arrowPathRef.current && arrowHeadRef.current) {
        gsap.fromTo(
          [arrowPathRef.current, arrowHeadRef.current],
          { drawSVG: '0%' },
          {
            drawSVG: '100%',
            duration: 1.0,
            stagger: 0.25,
            ease: MOTION.easeChalk,
            scrollTrigger: {
              trigger: section,
              start: 'top 68%',
              once: true,
            },
          }
        );
      }

      if (!btn || isTouchDevice()) return;

      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return;
        const rect = btn.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const maxPull = 10;
        const dist = Math.hypot(dx, dy);
        if (dist < 140) {
          const strength = (1 - dist / 140) * maxPull;
          const angle = Math.atan2(dy, dx);
          gsap.to(btn, {
            x: Math.cos(angle) * strength,
            y: Math.sin(angle) * strength,
            duration: 0.28,
            ease: 'power3.out',
          });
        } else {
          gsap.to(btn, { x: 0, y: 0, duration: 0.65, ease: MOTION.easeMagnetic });
        }
      };

      const onLeave = () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.65, ease: MOTION.easeMagnetic });
      };

      section.addEventListener('pointermove', onMove, { passive: true });
      section.addEventListener('pointerleave', onLeave, { passive: true });

      return () => {
        section.removeEventListener('pointermove', onMove);
        section.removeEventListener('pointerleave', onLeave);
      };
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="grain-surface surface-green relative bg-[#34D058] text-[#0E110F] min-h-[88svh] flex items-center py-24 overflow-hidden"
    >
      <div className="grid-container relative z-10 flex flex-col items-start">
        <h2 className="archivo-morph text-[clamp(3.2rem,9.5vw,9.2rem)] leading-[0.89] text-[#0E110F] max-w-[11ch]">
          Stop guessing. Start scaling.
        </h2>

        <div className="mt-12 flex flex-wrap items-center gap-6">
          <a
            ref={btnRef}
            href={SITE_LINKS.roadmap}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary-board min-h-[58px] px-8 text-[1.02rem] will-change-transform"
          >
            Get your free scaling roadmap
            <ArrowRight size={18} aria-hidden="true" />
          </a>

          <svg
            aria-hidden="true"
            viewBox="0 0 150 64"
            className="h-14 w-32 hidden sm:block -rotate-[6deg]"
            fill="none"
            style={{ filter: 'url(#chalk-rough-soft)' }}
          >
            <path
              ref={arrowPathRef}
              d="M142 12 C102 6, 56 18, 12 46"
              stroke="#0E110F"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              ref={arrowHeadRef}
              d="M24 28 L10 47 L34 49"
              stroke="#0E110F"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
