import { useMemo, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { ArrowRight } from 'lucide-react';
import { SITE_LINKS } from '../data/content';
import {
  calculateValueEquation,
  LEVER_LABELS,
  type LeverKey,
} from '../lib/valueEquation';
import { gsap, MOTION, prefersReducedMotion } from '../lib/motion';

const INITIAL_VALUES = {
  dream: 9,
  likelihood: 7,
  time: 2,
  effort: 1,
};

const SLIDER_ORDER: Array<{
  key: LeverKey;
  position: 'numerator' | 'denominator';
  hint: string;
}> = [
  { key: 'dream', position: 'numerator', hint: 'Higher is better' },
  { key: 'likelihood', position: 'numerator', hint: 'Higher is better' },
  { key: 'time', position: 'denominator', hint: 'Lower is better' },
  { key: 'effort', position: 'denominator', hint: 'Lower is better' },
];

export function ValueEquationLab() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const labRef = useRef<HTMLElement | null>(null);
  const numeratorRef = useRef<HTMLDivElement | null>(null);
  const denominatorRef = useRef<HTMLDivElement | null>(null);
  const numScaleTo = useRef<gsap.QuickToFunc | null>(null);
  const denScaleTo = useRef<gsap.QuickToFunc | null>(null);

  const result = useMemo(() => calculateValueEquation(values), [values]);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      if (numeratorRef.current) {
        numScaleTo.current = gsap.quickTo(numeratorRef.current, 'scale', {
          duration: 0.3,
          ease: MOTION.easeQuick,
        });
      }
      if (denominatorRef.current) {
        denScaleTo.current = gsap.quickTo(denominatorRef.current, 'scale', {
          duration: 0.3,
          ease: MOTION.easeQuick,
        });
      }
    },
    { scope: labRef }
  );

  const updateLever = (key: LeverKey, rawValue: number) => {
    const next = { ...values, [key]: rawValue };
    setValues(next);
    const computed = calculateValueEquation(next);
    if (!prefersReducedMotion()) {
      numScaleTo.current?.(computed.numeratorScale);
      denScaleTo.current?.(computed.denominatorScale);
    }
  };

  const liquidBottomOffset = 100 - result.score;
  const gaugeColor =
    result.tier === 'irresistible'
      ? '#34D058'
      : result.tier === 'decent'
        ? '#8BE09D'
        : '#F1EFE8';

  return (
    <section
      id="value-equation"
      ref={labRef}
      className="grain-surface relative z-20 bg-[#0E110F] pb-20 md:pb-28"
    >
      <div className="grid-container">
        {/* Panel overlapping Hero by 80px */}
        <div className="-mt-[80px] rounded-[28px] bg-[#171C19] border border-[#F1EFE8]/12 p-6 sm:p-10 lg:p-12 shadow-[0_30px_90px_rgba(0,0,0,0.45)]">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between border-b border-[#F1EFE8]/10 pb-8">
            <div>
              <h2 className="archivo-morph text-[clamp(2rem,4.5vw,3.75rem)] leading-[0.98] text-[#F1EFE8]">
                Score your offer in 10 seconds.
              </h2>
              <p className="mt-3 text-[1rem] text-[#F1EFE8]/68 max-w-[54ch]">
                Move the four levers. Bigger numbers on top and smaller numbers on the bottom
                push value up fast.
              </p>
            </div>

            <div className="text-left md:text-right shrink-0">
              <span className="text-[0.875rem] text-[#F1EFE8]/60 block">Live score</span>
              <span className="font-display-tight tabular-nums text-[clamp(2.5rem,5vw,4rem)] leading-none text-[#34D058]">
                {result.score}
                <span className="text-[1.4rem] text-[#F1EFE8]/45"> / 100</span>
              </span>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Fraction visualization */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <div className="rounded-[20px] bg-[#0E110F]/70 border border-[#F1EFE8]/10 px-6 py-9 sm:px-8 sm:py-11 flex flex-col items-center">
                <div className="text-[0.85rem] text-[#F1EFE8]/55 mb-5 self-start">
                  Value =
                </div>

                {/* Numerator */}
                <div
                  ref={numeratorRef}
                  className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-center origin-center will-change-transform"
                  style={
                    prefersReducedMotion()
                      ? { transform: `scale(${result.numeratorScale})` }
                      : undefined
                  }
                >
                  <span
                    className={`rounded-[10px] px-3 py-1.5 font-display-tight text-[1.15rem] sm:text-[1.35rem] leading-tight transition-colors ${
                      result.weakestLever === 'dream'
                        ? 'text-[#34D058] ring-1 ring-[#34D058]/60 lever-weak-pulse'
                        : 'text-[#F1EFE8]'
                    }`}
                  >
                    Dream ({values.dream})
                  </span>
                  <span className="font-chalk-note text-[1.6rem] text-[#F1EFE8]/60">&times;</span>
                  <span
                    className={`rounded-[10px] px-3 py-1.5 font-display-tight text-[1.15rem] sm:text-[1.35rem] leading-tight transition-colors ${
                      result.weakestLever === 'likelihood'
                        ? 'text-[#34D058] ring-1 ring-[#34D058]/60 lever-weak-pulse'
                        : 'text-[#F1EFE8]'
                    }`}
                  >
                    Likelihood ({values.likelihood})
                  </span>
                </div>

                {/* Chalk fraction bar */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 360 18"
                  className="my-5 h-4 w-full max-w-[360px]"
                  fill="none"
                  style={{ filter: 'url(#chalk-rough-soft)' }}
                >
                  <path
                    d="M6 10 Q110 5, 185 11 T354 8"
                    stroke="#F1EFE8"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>

                {/* Denominator */}
                <div
                  ref={denominatorRef}
                  className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-center origin-center will-change-transform"
                  style={
                    prefersReducedMotion()
                      ? { transform: `scale(${result.denominatorScale})` }
                      : undefined
                  }
                >
                  <span
                    className={`rounded-[10px] px-3 py-1.5 font-display-tight text-[1.15rem] sm:text-[1.35rem] leading-tight transition-colors ${
                      result.weakestLever === 'time'
                        ? 'text-[#34D058] ring-1 ring-[#34D058]/60 lever-weak-pulse'
                        : 'text-[#F1EFE8]'
                    }`}
                  >
                    Time ({values.time})
                  </span>
                  <span className="font-chalk-note text-[1.6rem] text-[#F1EFE8]/60">&times;</span>
                  <span
                    className={`rounded-[10px] px-3 py-1.5 font-display-tight text-[1.15rem] sm:text-[1.35rem] leading-tight transition-colors ${
                      result.weakestLever === 'effort'
                        ? 'text-[#34D058] ring-1 ring-[#34D058]/60 lever-weak-pulse'
                        : 'text-[#F1EFE8]'
                    }`}
                  >
                    Effort ({values.effort})
                  </span>
                </div>

                {/* Weakest lever tip */}
                <div className="mt-8 w-full border-t border-[#F1EFE8]/10 pt-5 flex items-start gap-3">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 36 24"
                    className="h-6 w-9 shrink-0 mt-0.5"
                    fill="none"
                    style={{ filter: 'url(#chalk-rough-soft)' }}
                  >
                    <path
                      d="M3 16 C12 6, 22 14, 31 8"
                      stroke="#34D058"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M23 5 L32 8 L28 16"
                      stroke="#34D058"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <div>
                    <p className="text-[0.95rem] font-semibold text-[#F1EFE8] leading-snug">
                      {result.verdict}
                    </p>
                    <p className="mt-1 text-[0.9rem] text-[#34D058] leading-snug">
                      Fix next: {result.tip}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sliders */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              {SLIDER_ORDER.map((item) => {
                const value = values[item.key];
                const isWeak = result.weakestLever === item.key;
                const pct = ((value - 1) / 9) * 100;
                const inputId = `slider-${item.key}`;

                return (
                  <div
                    key={item.key}
                    className={`rounded-[14px] px-4 py-3.5 transition-colors border ${
                      isWeak
                        ? 'bg-[#34D058]/[0.07] border-[#34D058]/55'
                        : 'bg-[#0E110F]/45 border-[#F1EFE8]/10'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <label
                        htmlFor={inputId}
                        className="text-[0.98rem] font-medium text-[#F1EFE8] leading-snug"
                      >
                        {LEVER_LABELS[item.key]}
                      </label>
                      <span
                        className={`font-display-tight tabular-nums text-[1.25rem] leading-none shrink-0 ${
                          isWeak ? 'text-[#34D058]' : 'text-[#F1EFE8]'
                        }`}
                      >
                        {value}
                      </span>
                    </div>

                    <div className="mt-1 flex items-center gap-3">
                      <input
                        id={inputId}
                        type="range"
                        min={1}
                        max={10}
                        step={1}
                        value={value}
                        data-cursor="Drag"
                        aria-valuetext={`${value} out of 10. Score ${result.score}. ${result.verdict}`}
                        onChange={(e) => updateLever(item.key, Number(e.target.value))}
                        className="chalk-slider"
                        style={
                          {
                            '--slider-pct': `${pct}%`,
                            '--slider-fill': isWeak ? '#34D058' : '#F1EFE8',
                          } as React.CSSProperties
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between text-[0.78rem] text-[#F1EFE8]/55 -mt-1">
                      <span>{item.hint}</span>
                      {isWeak ? (
                        <span className="text-[#34D058] font-medium">Weakest lever</span>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Vertical liquid gauge */}
            <div className="lg:col-span-2 flex lg:flex-col items-center justify-center gap-4">
              <div
                role="meter"
                aria-label="Offer value score"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={result.score}
                aria-valuetext={`${result.score} out of 100. ${result.verdict}`}
                className="relative h-[56px] w-full lg:h-[340px] lg:w-[76px] overflow-hidden rounded-[20px] bg-[#0E110F] border border-[#F1EFE8]/18"
              >
                {/* Desktop vertical liquid fill */}
                <div
                  className="hidden lg:block absolute inset-x-0 bottom-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] h-full"
                  style={{
                    transform: `translateY(${liquidBottomOffset}%)`,
                    backgroundColor: gaugeColor,
                  }}
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 120 20"
                    preserveAspectRatio="none"
                    className="absolute -top-[14px] left-0 h-[16px] w-full"
                  >
                    <path
                      d="M0 12 Q30 0, 60 12 T120 12 L120 20 L0 20 Z"
                      fill={gaugeColor}
                    />
                  </svg>
                </div>

                {/* Mobile horizontal liquid fill */}
                <div
                  className="lg:hidden absolute inset-y-0 left-0 w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{
                    transform: `translateX(-${liquidBottomOffset}%)`,
                    backgroundColor: gaugeColor,
                  }}
                />

                {/* Scale ticks */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 hidden lg:flex flex-col justify-between py-4 px-2"
                >
                  <span className="h-[1px] w-3 bg-[#F1EFE8]/35 self-end" />
                  <span className="h-[1px] w-4 bg-[#F1EFE8]/35 self-end" />
                  <span className="h-[1px] w-3 bg-[#F1EFE8]/35 self-end" />
                </div>
              </div>

              <div className="text-left lg:text-center shrink-0">
                <span className="block font-display-tight tabular-nums text-[1.4rem] leading-none text-[#F1EFE8]">
                  {result.rawScore}x
                </span>
                <span className="mt-1 block text-[0.78rem] text-[#F1EFE8]/55">
                  raw ratio
                </span>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#F1EFE8]/10 pt-8">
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
              onClick={() => {
                setValues(INITIAL_VALUES);
                const reset = calculateValueEquation(INITIAL_VALUES);
                numScaleTo.current?.(reset.numeratorScale);
                denScaleTo.current?.(reset.denominatorScale);
              }}
              className="text-[0.9rem] font-medium text-[#F1EFE8]/68 underline underline-offset-4 hover:text-[#F1EFE8] transition-colors min-h-[44px] px-2"
            >
              Reset sliders
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
