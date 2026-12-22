import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { PROOF_METRICS } from '../data/content';
import { gsap, MOTION, prefersReducedMotion } from '../lib/motion';

export function ProofStrip() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section || prefersReducedMotion()) return;

      const counters = section.querySelectorAll<HTMLElement>('[data-count-target]');
      counters.forEach((el) => {
        const target = Number(el.dataset.countTarget || '0');
        const decimals = Number(el.dataset.countDecimals || '0');
        const prefix = el.dataset.countPrefix || '';
        const suffix = el.dataset.countSuffix || '';
        const proxy = { val: 0 };

        gsap.to(proxy, {
          val: target,
          duration: MOTION.countUpDuration,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 86%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${prefix}${proxy.val.toFixed(decimals)}${suffix}`;
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Key milestones"
      className="grain-surface surface-light bg-[#EDEBE3] text-[#0E110F] py-14 md:py-16 border-b border-[#0E110F]/10"
    >
      <div className="grid-container">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8 lg:divide-x lg:divide-[#0E110F]/15">
          {PROOF_METRICS.map((metric, idx) => (
            <div
              key={metric.id}
              className={`flex flex-col items-start ${idx > 0 ? 'lg:pl-8' : ''}`}
            >
              <span
                className="font-display-tight tabular-nums text-[clamp(2.2rem,4vw,3.4rem)] leading-none text-[#0E5A2A]"
                data-count-target={metric.value}
                data-count-decimals={metric.decimals}
                data-count-prefix={metric.prefix}
                data-count-suffix={metric.suffix}
              >
                {metric.prefix}
                {metric.value.toFixed(metric.decimals)}
                {metric.suffix}
              </span>
              <span className="mt-2 text-[0.95rem] leading-[1.35] text-[#0E110F]/75 max-w-[22ch]">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
