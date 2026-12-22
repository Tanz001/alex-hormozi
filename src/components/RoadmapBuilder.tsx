import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { ArrowLeft, ArrowRight, ExternalLink, RotateCcw } from 'lucide-react';
import { ROADMAP_STEPS, SITE_LINKS } from '../data/content';
import { gsap, MOTION, prefersReducedMotion } from '../lib/motion';
import { ChalkDoodles } from './ChalkDoodles';

interface RoadmapSelections {
  revenue: string;
  businessType: string;
  goal: string;
}

const INITIAL_SELECTIONS: RoadmapSelections = {
  revenue: '',
  businessType: '',
  goal: '',
};

export function RoadmapBuilder() {
  const [step, setStep] = useState(0);
  const [selections, setSelections] = useState<RoadmapSelections>(INITIAL_SELECTIONS);
  const stepContentRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<SVGCircleElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);

  const isComplete = step === ROADMAP_STEPS.length;

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const el = stepContentRef.current;
      if (el) {
        gsap.fromTo(
          el,
          { x: 26, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.5, ease: MOTION.easeQuick }
        );
      }

      if (isComplete && pathRef.current) {
        gsap.fromTo(
          pathRef.current,
          { drawSVG: '0%' },
          { drawSVG: '100%', duration: 1.15, ease: MOTION.easeChalk }
        );
      }
    },
    { dependencies: [step, isComplete] }
  );

  // Subtle green dot traveling the milestone path
  useGSAP(
    () => {
      const path = pathRef.current;
      const dot = dotRef.current;
      if (!isComplete || !path || !dot || prefersReducedMotion()) return;

      const totalLength = path.getTotalLength();
      const tracker = { progress: 0 };

      const tween = gsap.to(tracker, {
        progress: 1,
        duration: 3.6,
        repeat: -1,
        ease: 'none',
        onUpdate: () => {
          const pt = path.getPointAtLength(tracker.progress * totalLength);
          dot.setAttribute('cx', String(pt.x));
          dot.setAttribute('cy', String(pt.y));
        },
      });

      return () => tween.kill();
    },
    { dependencies: [isComplete], scope: cardRef }
  );

  const selectOption = (value: string) => {
    const currentKey = ROADMAP_STEPS[step].key;
    setSelections((prev) => ({ ...prev, [currentKey]: value }));
    setStep((prev) => prev + 1);
  };

  const reset = () => {
    setSelections(INITIAL_SELECTIONS);
    setStep(0);
  };

  const milestones = [
    { label: 'Audit baseline', detail: selections.revenue || 'Stage' },
    { label: 'Sharpen model', detail: selections.businessType || 'Model' },
    { label: 'Fix bottleneck', detail: selections.goal || 'Priority' },
    { label: 'Scale systems', detail: 'Next milestone' },
  ];

  return (
    <section
      id="roadmap-builder"
      className="grain-surface board-texture relative overflow-hidden bg-[#0E110F] text-[#F1EFE8] py-20 md:py-28"
    >
      <ChalkDoodles variant="roadmap" />

      <div className="grid-container relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left: heading + 3-step interactive builder */}
        <div className="lg:col-span-6">
          <h2 className="archivo-morph text-[#F1EFE8]">
            Get your scaling roadmap in under 30 seconds.
          </h2>
          <p className="mt-4 text-[1.05rem] text-[#F1EFE8]/72 max-w-[46ch]">
            Pick your stage, business type, and focus below. Nothing is stored or sent—this
            preview prepares the path before opening the real page.
          </p>

          {/* Step progress rail */}
          <div className="mt-8 flex items-center gap-2" aria-label="Builder progress">
            {[0, 1, 2].map((idx) => (
              <span
                key={idx}
                className={`h-[4px] rounded-full transition-all duration-300 ${
                  idx < step || isComplete
                    ? 'w-12 bg-[#34D058]'
                    : idx === step
                      ? 'w-12 bg-[#F1EFE8]'
                      : 'w-8 bg-[#F1EFE8]/20'
                }`}
              />
            ))}
          </div>

          <div className="mt-7 min-h-[220px]">
            <div ref={stepContentRef}>
              {!isComplete ? (
                <div>
                  <h3 className="text-[1.25rem] font-semibold text-[#F1EFE8]">
                    {ROADMAP_STEPS[step].question}
                  </h3>

                  <div
                    role="group"
                    aria-label={ROADMAP_STEPS[step].question}
                    className="mt-5 flex flex-wrap gap-3"
                  >
                    {ROADMAP_STEPS[step].options.map((option) => {
                      const active =
                        selections[ROADMAP_STEPS[step].key] === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => selectOption(option)}
                          aria-pressed={active}
                          className={`min-h-[48px] rounded-[999px] px-5 py-2.5 text-[0.95rem] font-medium transition-colors border ${
                            active
                              ? 'bg-[#34D058] text-[#0E110F] border-[#34D058]'
                              : 'bg-[#171C19] text-[#F1EFE8] border-[#F1EFE8]/22 hover:border-[#34D058]'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>

                  {step > 0 ? (
                    <button
                      type="button"
                      onClick={() => setStep((prev) => prev - 1)}
                      className="mt-6 inline-flex items-center gap-1.5 text-[0.9rem] font-medium text-[#F1EFE8]/68 hover:text-[#F1EFE8] min-h-[44px]"
                    >
                      <ArrowLeft size={16} aria-hidden="true" />
                      Back
                    </button>
                  ) : null}
                </div>
              ) : (
                <div className="flex flex-col items-start gap-6">
                  <div>
                    <h3 className="text-[1.35rem] font-semibold text-[#34D058]">
                      Your sketch is ready.
                    </h3>
                    <p className="mt-2 text-[0.98rem] text-[#F1EFE8]/75">
                      {selections.revenue} · {selections.businessType} · {selections.goal}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href={SITE_LINKS.roadmap}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary-green"
                    >
                      Get my roadmap
                      <ExternalLink size={16} aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={reset}
                      className="btn-secondary-chalk"
                    >
                      <RotateCcw size={16} aria-hidden="true" />
                      Start over
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: Chalk-drawn roadmap milestone card */}
        <div className="lg:col-span-6">
          <div
            ref={cardRef}
            className="rounded-[28px] bg-[#171C19] border border-[#F1EFE8]/12 p-7 sm:p-10 min-h-[380px] flex flex-col justify-between"
          >
            <div className="flex items-center justify-between gap-4">
              <span className="text-[0.95rem] font-medium text-[#F1EFE8]">
                {isComplete ? 'Roadmap path ready' : 'Roadmap preview'}
              </span>
              <span className="text-[0.85rem] text-[#F1EFE8]/55">
                Step {Math.min(step + 1, 3)} of 3
              </span>
            </div>

            <div className="relative my-6">
              <svg
                viewBox="0 0 560 150"
                className="w-full h-auto overflow-visible"
                fill="none"
                aria-hidden="true"
                style={{ filter: 'url(#chalk-rough-soft)' }}
              >
                {/* Faint guide track */}
                <path
                  d="M28 112 C125 112, 145 48, 224 48 C302 48, 326 108, 404 92 C464 80, 492 38, 532 34"
                  stroke="rgba(241,239,232,0.16)"
                  strokeWidth="3"
                  strokeDasharray="6 8"
                />
                {/* Drawn chalk active path */}
                <path
                  ref={pathRef}
                  d="M28 112 C125 112, 145 48, 224 48 C302 48, 326 108, 404 92 C464 80, 492 38, 532 34"
                  stroke={isComplete ? '#34D058' : '#F1EFE8'}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  style={{ opacity: isComplete ? 1 : 0.45 }}
                />

                {/* 4 milestone stops */}
                {[
                  { x: 28, y: 112 },
                  { x: 224, y: 48 },
                  { x: 404, y: 92 },
                  { x: 532, y: 34 },
                ].map((pt, idx) => (
                  <g key={idx}>
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r="9"
                      fill="#171C19"
                      stroke={idx < step || isComplete ? '#34D058' : 'rgba(241,239,232,0.5)'}
                      strokeWidth="3"
                    />
                  </g>
                ))}

                {/* Travelling green dot when complete */}
                <circle
                  ref={dotRef}
                  cx={28}
                  cy={112}
                  r="6"
                  fill="#34D058"
                  style={{ opacity: isComplete ? 1 : 0 }}
                />
              </svg>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-[#F1EFE8]/10 pt-5">
              {milestones.map((m, idx) => {
                const active = idx < step || isComplete;
                return (
                  <div key={m.label}>
                    <span
                      className={`block text-[0.78rem] font-semibold ${
                        active ? 'text-[#34D058]' : 'text-[#F1EFE8]/50'
                      }`}
                    >
                      {m.label}
                    </span>
                    <span className="mt-1 block text-[0.88rem] text-[#F1EFE8] leading-snug">
                      {m.detail}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="mt-3 text-[0.82rem] text-[#F1EFE8]/55 flex items-center gap-1.5">
            <ArrowRight size={14} aria-hidden="true" className="text-[#34D058]" />
            Opens Acquisition.com in a new tab. No data collected here.
          </p>
        </div>
      </div>
    </section>
  );
}
