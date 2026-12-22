import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { ArrowRight } from 'lucide-react';
import { HERO_BOOKS, SITE_LINKS } from '../data/content';
import { gsap, isTouchDevice, MOTION, prefersReducedMotion } from '../lib/motion';
import { ChalkDoodles } from './ChalkDoodles';

interface HeroSectionProps {
  ready: boolean;
  onScrollToBooks: () => void;
}

const HEADLINE_LINES = [
  { text: 'Offers.', accent: '#7B5CF0', path: 'M4 11 Q90 3, 195 10 T380 8' },
  { text: 'Leads.', accent: '#3E7BFA', path: 'M4 10 Q105 16, 200 6 T365 11' },
  { text: 'Money.', accent: '#34D058', path: 'M4 11 Q85 4, 210 12 T390 7' },
];

export function HeroSection({ ready, onScrollToBooks }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const fanRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const lines = section.querySelectorAll('.hero-line-inner');
      const underlines = section.querySelectorAll('.hero-chalk-underline');
      const fades = section.querySelectorAll('.hero-support-reveal');
      const fan = fanRef.current;

      if (prefersReducedMotion()) {
        gsap.set([lines, fades], { yPercent: 0, opacity: 1 });
        gsap.set(underlines, { drawSVG: '100%' });
        return;
      }

      if (!ready) {
        gsap.set(lines, { yPercent: 110 });
        gsap.set(fades, { opacity: 0, y: 18 });
        gsap.set(underlines, { drawSVG: '0%' });
        return;
      }

      const tl = gsap.timeline();
      tl.to(lines, {
        yPercent: 0,
        duration: MOTION.durationEntrance,
        stagger: MOTION.staggerHero,
        ease: MOTION.easeEntrance,
      })
        .to(
          underlines,
          {
            drawSVG: '100%',
            duration: 0.75,
            stagger: 0.12,
            ease: MOTION.easeChalk,
          },
          '-=0.55'
        )
        .to(
          fades,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.08,
            ease: MOTION.easeEntrance,
          },
          '-=0.65'
        );

      // 3D book fan cursor tilt
      if (fan && !isTouchDevice()) {
        const rotateYTo = gsap.quickTo(fan, 'rotateY', {
          duration: 0.55,
          ease: MOTION.easeQuick,
        });
        const rotateXTo = gsap.quickTo(fan, 'rotateX', {
          duration: 0.55,
          ease: MOTION.easeQuick,
        });

        const onPointerMove = (e: PointerEvent) => {
          if (e.pointerType !== 'mouse') return;
          const rect = section.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;
          rotateYTo(nx * 24); // -12deg to +12deg
          rotateXTo(-ny * 10);
        };

        const onPointerLeave = () => {
          rotateYTo(0);
          rotateXTo(0);
        };

        section.addEventListener('pointermove', onPointerMove, { passive: true });
        section.addEventListener('pointerleave', onPointerLeave, { passive: true });

        return () => {
          section.removeEventListener('pointermove', onPointerMove);
          section.removeEventListener('pointerleave', onPointerLeave);
        };
      }
    },
    { scope: sectionRef, dependencies: [ready] }
  );

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="grain-surface board-texture relative min-h-[100svh] overflow-hidden pb-32 pt-28 md:pb-36 md:pt-32 flex items-center"
    >
      <ChalkDoodles variant="hero" />

      <div className="grid-container relative z-10 grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-7">
        {/* Left column: headline + support + actions */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <h1 className="flex flex-col items-start text-[#F1EFE8]">
            {HEADLINE_LINES.map((item) => (
              <span key={item.text} className="relative inline-block overflow-hidden pb-2 pr-4">
                <span className="hero-line-inner archivo-morph inline-block will-change-transform">
                  {item.text}
                </span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 400 18"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute bottom-0 left-0 h-[12px] md:h-[16px] w-[96%]"
                  fill="none"
                  style={{ filter: 'url(#chalk-rough-soft)' }}
                >
                  <path
                    className="hero-chalk-underline"
                    d={item.path}
                    stroke={item.accent}
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            ))}
          </h1>

          <p className="hero-support-reveal mt-8 max-w-[48ch] text-[1.125rem] md:text-[1.25rem] leading-[1.55] text-[#F1EFE8]/78">
            Three things every business needs. Make an offer people can&apos;t refuse, get
            strangers to want it, then turn customers into cash flow.
          </p>

          <div className="hero-support-reveal mt-9 flex flex-wrap items-center gap-4">
            <a
              href={SITE_LINKS.roadmap}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-green"
            >
              Get your free scaling roadmap
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onScrollToBooks}
              className="btn-secondary-chalk"
            >
              Read the books
            </button>
          </div>
        </div>

        {/* Right column: 3D book fan placeholder blocks + single chalk note */}
        <div className="lg:col-span-5 relative flex items-center justify-center lg:justify-end">
          <div
            className="relative w-full max-w-[440px] py-8"
            style={{ perspective: '1100px' }}
          >
            {/* Single chalk annotation in viewport */}
            <div className="hero-support-reveal pointer-events-none absolute -top-2 right-2 z-20 rotate-[7deg] flex flex-col items-end">
              <span className="font-chalk-note text-[1.55rem] md:text-[1.75rem] text-[#34D058]">
                #1 bestsellers
              </span>
              <svg
                aria-hidden="true"
                viewBox="0 0 80 42"
                className="h-9 w-16 -mt-1 mr-6"
                fill="none"
                style={{ filter: 'url(#chalk-rough-soft)' }}
              >
                <path
                  d="M66 4 C46 10, 26 20, 14 34"
                  stroke="#34D058"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M12 22 L13 35 L26 32"
                  stroke="#34D058"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div
              ref={fanRef}
              className="relative mx-auto h-[320px] sm:h-[360px] w-full max-w-[400px]"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {HERO_BOOKS.map((book, idx) => {
                const fanStyles = [
                  'left-[2%] top-[34px] -rotate-[11deg] z-10',
                  'left-[24%] top-[8px] -rotate-[1deg] z-20',
                  'right-[2%] top-[42px] rotate-[11deg] z-30',
                ][idx];
                const gradients = [
                  'linear-gradient(145deg, #271E45 0%, #4E39A8 56%, #7B5CF0 100%)',
                  'linear-gradient(145deg, #162645 0%, #244EA8 56%, #3E7BFA 100%)',
                  'linear-gradient(145deg, #0D2B1A 0%, #166534 56%, #34D058 100%)',
                ][idx];

                return (
                  <a
                    key={book.id}
                    href={book.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="Read"
                    aria-label={`Read ${book.title}`}
                    className={`group absolute w-[170px] sm:w-[196px] aspect-[2/3] rounded-[14px] p-5 flex flex-col justify-between text-left shadow-[0_24px_50px_rgba(0,0,0,0.52)] ring-1 ring-white/15 transition-transform duration-300 ease-out hover:-translate-y-2 ${fanStyles}`}
                    style={{
                      background: gradients,
                      transform: `translateZ(${(idx + 1) * 18}px)`,
                    }}
                  >
                    <div className="flex flex-col gap-2">
                      <span className="h-[2px] w-8 rounded-full bg-white/50" />
                      <span className="text-[11px] font-medium tracking-wide text-white/75">
                        {book.placeholder}
                      </span>
                    </div>

                    <div>
                      <p className="font-display-tight text-[1.45rem] sm:text-[1.65rem] leading-[0.95] text-white">
                        {book.title}
                      </p>
                      <p className="mt-2 text-[0.78rem] leading-[1.35] text-white/80">
                        {book.subtitle}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
