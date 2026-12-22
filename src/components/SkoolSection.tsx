import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight } from 'lucide-react';
import { SITE_LINKS } from '../data/content';
import { gsap, MOTION, prefersReducedMotion } from '../lib/motion';

const LEADERBOARD_SLOTS = [
  'Community slot A',
  'Community slot B',
  'Community slot C',
  'Community slot D',
];

export function SkoolSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;
      const checks = section.querySelectorAll('.skool-check-path');
      if (prefersReducedMotion()) {
        gsap.set(checks, { drawSVG: '100%' });
        return;
      }

      gsap.fromTo(
        checks,
        { drawSVG: '0%' },
        {
          drawSVG: '100%',
          duration: 0.7,
          stagger: 0.14,
          ease: MOTION.easeChalk,
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="skool"
      ref={sectionRef}
      className="grain-surface bg-[#0E110F] text-[#F1EFE8] py-16 md:py-22 border-y border-[#F1EFE8]/10"
    >
      <div className="grid-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7">
          <h2 className="archivo-morph text-[clamp(2.2rem,5vw,4rem)] leading-[0.98] text-[#F1EFE8]">
            The easiest business to start.
          </h2>
          <p className="mt-4 text-[1.05rem] leading-[1.6] text-[#F1EFE8]/74 max-w-[48ch]">
            Try Skool Games free and see how people build a business from scratch with a
            community around them.
          </p>
          <div className="mt-8">
            <a
              href={SITE_LINKS.skool}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-green"
            >
              Start the free trial
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-[24px] bg-[#171C19] border border-[#F1EFE8]/12 p-6 sm:p-7">
            <div className="flex items-center justify-between border-b border-[#F1EFE8]/10 pb-3 mb-2">
              <span className="text-[0.875rem] font-medium text-[#F1EFE8]/80">
                Leaderboard placeholder
              </span>
              <span className="text-[0.8rem] text-[#F1EFE8]/50">Skool Games</span>
            </div>

            <ul className="divide-y divide-[#F1EFE8]/10">
              {LEADERBOARD_SLOTS.map((slot) => (
                <li key={slot} className="flex items-center justify-between py-3.5 gap-4">
                  <div className="flex items-center gap-3">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5 shrink-0"
                      fill="none"
                      aria-hidden="true"
                      style={{ filter: 'url(#chalk-rough-soft)' }}
                    >
                      <path
                        className="skool-check-path"
                        d="M4 13 L9.5 18.5 L20 6.5"
                        stroke="#34D058"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="text-[0.95rem] text-[#F1EFE8]/88">{slot}</span>
                  </div>
                  <span className="h-[6px] w-16 rounded-full bg-[#F1EFE8]/12" aria-hidden="true" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
