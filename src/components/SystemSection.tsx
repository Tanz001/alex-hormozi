import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight } from 'lucide-react';
import { SYSTEM_STAGES } from '../data/content';
import { gsap, MOTION, prefersReducedMotion, ScrollTrigger } from '../lib/motion';
import { ChalkDoodles } from './ChalkDoodles';

function OfferStackDiagram() {
  return (
    <svg
      viewBox="0 0 380 260"
      className="w-full max-w-[380px] h-auto"
      fill="none"
      aria-hidden="true"
      style={{ filter: 'url(#chalk-rough-soft)' }}
    >
      <path className="sys-draw" d="M28 206 L352 206 L352 238 L28 238 Z" stroke="#F1EFE8" strokeWidth="2.8" />
      <text x="48" y="228" fill="#F1EFE8" fontSize="14" fontFamily="Inter Tight, sans-serif">Core offer</text>

      <path className="sys-draw" d="M52 154 L328 154 L328 188 L52 188 Z" stroke="#F1EFE8" strokeWidth="2.8" />
      <text x="72" y="176" fill="#F1EFE8" fontSize="14" fontFamily="Inter Tight, sans-serif">Bonus 1: Faster start</text>

      <path className="sys-draw" d="M76 102 L304 102 L304 136 L76 136 Z" stroke="#F1EFE8" strokeWidth="2.8" />
      <text x="96" y="124" fill="#F1EFE8" fontSize="14" fontFamily="Inter Tight, sans-serif">Bonus 2: Templates &amp; tools</text>

      <path className="sys-draw" d="M100 50 L280 50 L280 84 L100 84 Z" stroke="#7B5CF0" strokeWidth="3.2" />
      <text x="120" y="72" fill="#F1EFE8" fontSize="14" fontWeight="600" fontFamily="Inter Tight, sans-serif">Guarantee</text>

      <path className="sys-draw" d="M190 38 L190 12 M178 24 L190 10 L202 24" stroke="#34D058" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function FunnelDiagram() {
  return (
    <svg
      viewBox="0 0 380 260"
      className="w-full max-w-[380px] h-auto"
      fill="none"
      aria-hidden="true"
      style={{ filter: 'url(#chalk-rough-soft)' }}
    >
      <path className="sys-draw" d="M36 32 L344 32 L272 118 L108 118 Z" stroke="#F1EFE8" strokeWidth="2.8" strokeLinejoin="round" />
      <text x="136" y="80" fill="#F1EFE8" fontSize="15" fontFamily="Inter Tight, sans-serif">Strangers</text>

      <path className="sys-draw" d="M108 128 L272 128 L234 196 L146 196 Z" stroke="#3E7BFA" strokeWidth="3" strokeLinejoin="round" />
      <text x="148" y="168" fill="#F1EFE8" fontSize="14" fontWeight="600" fontFamily="Inter Tight, sans-serif">Engaged leads</text>

      <path className="sys-draw" d="M190 202 L190 242 M175 228 L190 244 L205 228" stroke="#34D058" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle className="sys-draw" cx="88" cy="18" r="4" fill="#F1EFE8" />
      <circle className="sys-draw" cx="145" cy="14" r="4" fill="#F1EFE8" />
      <circle className="sys-draw" cx="215" cy="16" r="4" fill="#F1EFE8" />
      <circle className="sys-draw" cx="288" cy="14" r="4" fill="#F1EFE8" />
    </svg>
  );
}

function MoneyLoopDiagram() {
  return (
    <svg
      viewBox="0 0 380 260"
      className="w-full max-w-[380px] h-auto"
      fill="none"
      aria-hidden="true"
      style={{ filter: 'url(#chalk-rough-soft)' }}
    >
      {/* Rising cash flow curve */}
      <path
        className="sys-draw"
        d="M36 218 C110 210, 152 158, 206 122 C258 88, 300 58, 344 36"
        stroke="#34D058"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <path
        className="sys-draw"
        d="M320 34 L346 35 L336 60"
        stroke="#34D058"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Reinvestment loop */}
      <path
        className="sys-draw"
        d="M150 184 A68 68 0 1 1 258 172"
        stroke="#F1EFE8"
        strokeWidth="2.6"
        strokeDasharray="7 8"
      />
      <path
        className="sys-draw"
        d="M250 156 L260 174 L240 174"
        stroke="#F1EFE8"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text x="148" y="226" fill="#F1EFE8" fontSize="13" fontFamily="Inter Tight, sans-serif">First sale funds growth</text>
    </svg>
  );
}

const BOOK_GRADIENTS = [
  'linear-gradient(155deg, #271E45 0%, #5741BA 60%, #7B5CF0 100%)',
  'linear-gradient(155deg, #162645 0%, #2654BA 60%, #3E7BFA 100%)',
  'linear-gradient(155deg, #0D2B1A 0%, #156A36 60%, #34D058 100%)',
];

export function SystemSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const [activeStage, setActiveStage] = useState(0);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      const progressBar = progressRef.current;
      if (!section || !track) return;

      const drawPaths = section.querySelectorAll('.sys-draw');
      if (prefersReducedMotion()) {
        gsap.set(drawPaths, { drawSVG: '100%' });
        return;
      }

      const mm = gsap.matchMedia();

      // Desktop pinned horizontal scroll
      mm.add('(min-width: 1024px)', () => {
        const getScrollDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 120);

        const tween = gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            pin: true,
            scrub: 0.65,
            start: 'top top',
            end: () => `+=${Math.max(1200, getScrollDistance())}`,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = self.progress;
              if (progressBar) {
                progressBar.style.transform = `scaleX(${Math.max(0.05, p)})`;
              }
              const idx = p < 0.34 ? 0 : p < 0.68 ? 1 : 2;
              setActiveStage(idx);
            },
          },
        });

        // Draw each stage's chalk SVG as it enters
        const panels = track.querySelectorAll('.system-panel');
        panels.forEach((panel, idx) => {
          const paths = panel.querySelectorAll('.sys-draw');
          if (idx === 0) {
            gsap.fromTo(
              paths,
              { drawSVG: '0%' },
              {
                drawSVG: '100%',
                duration: 1.05,
                stagger: 0.08,
                ease: MOTION.easeChalk,
                scrollTrigger: {
                  trigger: section,
                  start: 'top 72%',
                  once: true,
                },
              }
            );
          } else {
            gsap.fromTo(
              paths,
              { drawSVG: '0%' },
              {
                drawSVG: '100%',
                duration: 0.9,
                stagger: 0.08,
                ease: MOTION.easeChalk,
                scrollTrigger: {
                  trigger: panel,
                  containerAnimation: tween,
                  start: 'left 78%',
                  once: true,
                },
              }
            );
          }
        });

        return () => {
          tween.kill();
          ScrollTrigger.getAll().forEach((st) => {
            if (st.trigger === section) st.kill();
          });
        };
      });

      // Mobile / Tablet: no pin, reveal chalk SVGs on view
      mm.add('(max-width: 1023px)', () => {
        gsap.set(drawPaths, { drawSVG: '100%' });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="system"
      ref={sectionRef}
      className="grain-surface board-texture relative overflow-hidden bg-[#0E110F] text-[#F1EFE8] py-20 lg:py-0 lg:min-h-[100svh] flex flex-col justify-center"
    >
      <ChalkDoodles variant="system" />

      <div className="grid-container relative z-10 pt-4 lg:pt-20 pb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="archivo-morph text-[#F1EFE8]">The $100M system.</h2>
          <p className="mt-2 text-[1rem] text-[#F1EFE8]/68">
            Three books. One order. Fix them in sequence.
          </p>
        </div>
        <div className="text-[0.9rem] text-[#F1EFE8]/60 tabular-nums shrink-0">
          Stage {activeStage + 1} of 3
        </div>
      </div>

      {/* Horizontal pinned track on desktop / horizontal snap swipe on mobile */}
      <div className="relative z-10 w-full overflow-x-auto lg:overflow-visible no-scrollbar snap-x snap-mandatory lg:snap-none">
        <div
          ref={trackRef}
          className="flex gap-6 lg:gap-10 px-5 md:px-7 lg:pl-[max(28px,calc((100vw-1320px)/2+28px))] lg:pr-24 pb-8 pt-6 w-max"
        >
          {SYSTEM_STAGES.map((stage, idx) => (
            <article
              key={stage.id}
              className="system-panel snap-center relative w-[86vw] sm:w-[74vw] lg:w-[740px] xl:w-[820px] shrink-0 rounded-[28px] bg-[#171C19] border border-[#F1EFE8]/12 p-7 sm:p-10 lg:p-12 flex flex-col justify-between min-h-[420px] lg:min-h-[460px]"
            >
              {/* Grid-break overlapping book placeholder on panel corner */}
              <div
                aria-hidden="true"
                className="hidden sm:flex absolute -top-6 right-8 w-[112px] aspect-[2/3] rounded-[10px] p-3 flex-col justify-between shadow-[0_20px_40px_rgba(0,0,0,0.45)] ring-1 ring-white/15 rotate-[4deg]"
                style={{ background: BOOK_GRADIENTS[idx] }}
              >
                <span className="text-[9px] font-medium text-white/75 leading-tight">
                  {stage.coverLabel}
                </span>
                <span className="font-display-tight text-[0.95rem] leading-[0.95] text-white">
                  {stage.book}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-6 pr-2 sm:pr-12 md:pr-0">
                  <span
                    className="font-display-tight tabular-nums text-[4.5rem] sm:text-[5.5rem] leading-none block"
                    style={{ color: stage.accent }}
                  >
                    {stage.number}
                  </span>
                  <h3 className="mt-2 font-display-tight text-[clamp(2rem,3.6vw,3.1rem)] leading-[0.98] text-[#F1EFE8]">
                    {stage.title}
                  </h3>
                  <p className="mt-4 text-[1.1rem] leading-[1.5] text-[#F1EFE8]/78 max-w-[30ch]">
                    {stage.copy}
                  </p>
                </div>

                <div className="md:col-span-6 flex items-center justify-center md:justify-end md:pt-14">
                  {idx === 0 ? <OfferStackDiagram /> : null}
                  {idx === 1 ? <FunnelDiagram /> : null}
                  {idx === 2 ? <MoneyLoopDiagram /> : null}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#F1EFE8]/10 flex flex-wrap items-center justify-between gap-4">
                <span className="text-[0.9rem] text-[#F1EFE8]/60">{stage.book}</span>
                <a
                  href={stage.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="Read"
                  className="inline-flex items-center gap-1.5 text-[0.95rem] font-semibold text-[#34D058] hover:text-[#5BE078] transition-colors min-h-[44px]"
                >
                  Read the book
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Bottom green progress bar */}
      <div className="grid-container relative z-10 pb-8 lg:pb-12">
        <div className="h-[3px] w-full overflow-hidden rounded-full bg-[#F1EFE8]/14">
          <div
            ref={progressRef}
            className="h-full w-full origin-left bg-[#34D058] transition-transform duration-150 ease-out"
            style={{ transform: 'scaleX(0.33)' }}
          />
        </div>
      </div>
    </section>
  );
}
