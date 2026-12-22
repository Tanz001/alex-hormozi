import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight } from 'lucide-react';
import { SITE_LINKS } from '../data/content';
import { gsap, MOTION, prefersReducedMotion } from '../lib/motion';

export function AcquisitionSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const countRef = useRef<HTMLSpanElement | null>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const el = countRef.current;
      if (!section || !el || prefersReducedMotion()) return;

      const proxy = { val: 0 };
      gsap.to(proxy, {
        val: 200,
        duration: MOTION.countUpDuration,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 78%',
          once: true,
        },
        onUpdate: () => {
          el.textContent = `$${Math.round(proxy.val)}M+`;
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="acquisition"
      ref={sectionRef}
      className="grain-surface surface-wash bg-[#D9F7DF] text-[#0E110F] py-20 md:py-28"
    >
      <div className="grid-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7">
          <h2 className="archivo-morph text-[#0E110F] max-w-[14ch]">
            We invest in founders and help them scale.
          </h2>
          <p className="mt-6 text-[1.15rem] leading-[1.6] text-[#0E110F]/80 max-w-[52ch]">
            Acquisition.com is a holding company that backs founder-owned businesses and works
            alongside them to grow.
          </p>

          <div className="mt-10 border-t border-[#0E110F]/15 pt-8">
            <span
              ref={countRef}
              className="font-display-tight tabular-nums text-[clamp(3.2rem,7vw,6rem)] leading-[0.9] text-[#0E5A2A] block"
            >
              $200M+
            </span>
            <p className="mt-2 text-[1.05rem] font-medium text-[#0E110F]/80">
              a year, combined portfolio revenue
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <a
              href={SITE_LINKS.acquisition}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[1rem] font-semibold text-[#0E5A2A] underline underline-offset-4 hover:text-[#0E110F] transition-colors min-h-[44px]"
            >
              How we work with founders
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a
              href={SITE_LINKS.careers}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[1rem] font-semibold text-[#0E110F] underline underline-offset-4 hover:text-[#0E5A2A] transition-colors min-h-[44px]"
            >
              Careers
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Labelled gradient placeholder block */}
        <div className="lg:col-span-5 flex justify-start lg:justify-end">
          <div
            className="relative w-full max-w-[400px] aspect-[4/5] rounded-[28px] p-7 flex flex-col justify-between text-[#F1EFE8] overflow-hidden"
            style={{
              background:
                'linear-gradient(155deg, #0E110F 0%, #17271D 58%, #0E5A2A 100%)',
            }}
          >
            <span className="text-[0.875rem] font-medium text-[#F1EFE8]/75">
              Photo: Alex
            </span>
            <div>
              <p className="font-display-tight text-[1.75rem] leading-[1.02] text-[#F1EFE8]">
                Acquisition.com
              </p>
              <p className="mt-2 text-[0.9rem] text-[#F1EFE8]/72">
                Co-founded to scale founder-owned businesses.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
