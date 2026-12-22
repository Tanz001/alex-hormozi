import { ArrowUpRight, Play } from 'lucide-react';
import { SITE_LINKS } from '../data/content';
import { isTouchDevice, prefersReducedMotion } from '../lib/motion';

function useTiltHandlers() {
  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion() || isTouchDevice() || e.pointerType !== 'mouse') return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${px * 6}deg) rotateX(${-py * 6}deg)`;
  };

  const onPointerLeave = (e: React.PointerEvent<HTMLElement>) => {
    e.currentTarget.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg)';
  };

  return { onPointerMove, onPointerLeave };
}

const WAVE_BARS = [24, 58, 38, 86, 62, 96, 44, 72, 52, 90, 34, 68, 48, 82, 28, 60];

export function StartFreeSection() {
  const tilt = useTiltHandlers();

  return (
    <section
      id="start-free"
      className="grain-surface surface-light bg-[#EDEBE3] text-[#0E110F] py-20 md:py-28"
    >
      <div className="grid-container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <h2 className="archivo-morph text-[#0E110F]">Start free. Seriously.</h2>
          <p className="text-[1.05rem] text-[#0E110F]/72 max-w-[40ch]">
            Read, watch, or listen before you spend a dollar. Every resource links straight to
            his public pages.
          </p>
        </div>

        {/* Asymmetric bento with unequal tiles */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Largest anchor tile: Personalised roadmap */}
          <a
            href={SITE_LINKS.roadmap}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="Read"
            onPointerMove={tilt.onPointerMove}
            onPointerLeave={tilt.onPointerLeave}
            className="md:col-span-7 md:row-span-2 group rounded-[28px] bg-[#0E110F] text-[#F1EFE8] p-8 sm:p-10 lg:p-12 flex flex-col justify-between min-h-[340px] md:min-h-[460px] transition-transform duration-300 ease-out will-change-transform"
          >
            <div>
              <h3 className="font-display-tight text-[clamp(2rem,4vw,3.4rem)] leading-[0.98] text-[#F1EFE8] max-w-[14ch]">
                Your personalised $100M scaling roadmap.
              </h3>
              <p className="mt-4 text-[1.05rem] leading-[1.55] text-[#F1EFE8]/72 max-w-[42ch]">
                Answer a few short questions on Acquisition.com and get the specific focus area
                for your stage of growth.
              </p>
            </div>

            <div className="mt-10 flex items-end justify-between gap-6 border-t border-[#F1EFE8]/12 pt-6">
              <div className="flex items-center gap-3 text-[0.9rem] text-[#F1EFE8]/65">
                <span>acquisition.com</span>
                <span aria-hidden="true">·</span>
                <span>Free</span>
              </div>
              <span className="btn-primary-green">
                Get the roadmap
                <ArrowUpRight size={17} aria-hidden="true" />
              </span>
            </div>
          </a>

          {/* Free books & audiobooks */}
          <a
            href={SITE_LINKS.books}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="Read"
            onPointerMove={tilt.onPointerMove}
            onPointerLeave={tilt.onPointerLeave}
            className="md:col-span-5 rounded-[28px] bg-[#D9F7DF] text-[#0E110F] p-7 sm:p-8 flex flex-col justify-between min-h-[218px] transition-transform duration-300 ease-out will-change-transform"
          >
            <h3 className="font-display-tight text-[1.85rem] leading-[1.02]">
              Free books and audiobooks
            </h3>
            <div className="mt-6 flex items-center justify-between gap-4">
              <span className="text-[0.95rem] text-[#0E110F]/78 max-w-[26ch]">
                $100M Offers, Leads, and Money Models.
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-[0.95rem] text-[#0E5A2A] whitespace-nowrap shrink-0">
                Open books
                <ArrowUpRight size={16} aria-hidden="true" />
              </span>
            </div>
          </a>

          {/* Free video courses */}
          <a
            href={SITE_LINKS.training}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="Play"
            onPointerMove={tilt.onPointerMove}
            onPointerLeave={tilt.onPointerLeave}
            className="md:col-span-5 rounded-[28px] border border-[#0E110F]/14 bg-[#F6F5F0] text-[#0E110F] p-7 sm:p-8 flex flex-col justify-between min-h-[218px] transition-transform duration-300 ease-out will-change-transform"
          >
            <h3 className="font-display-tight text-[1.85rem] leading-[1.02]">
              Free video courses
            </h3>
            <div className="mt-6 flex items-center justify-between gap-4">
              <span className="text-[0.95rem] text-[#0E110F]/75 max-w-[28ch]">
                Structured lessons on offers, leads, and scaling.
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-[0.95rem] text-[#0E5A2A] whitespace-nowrap shrink-0">
                Watch free
                <ArrowUpRight size={16} aria-hidden="true" />
              </span>
            </div>
          </a>

          {/* The Game podcast with animated waveform */}
          <a
            href={SITE_LINKS.podcast}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="Play"
            onPointerMove={tilt.onPointerMove}
            onPointerLeave={tilt.onPointerLeave}
            className="md:col-span-7 rounded-[28px] border border-[#0E110F]/14 bg-[#F6F5F0] text-[#0E110F] p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6 transition-transform duration-300 ease-out will-change-transform"
          >
            <div className="flex flex-col gap-2">
              <h3 className="font-display-tight text-[1.95rem] leading-[1.02]">
                The Game podcast
              </h3>
              <p className="text-[0.98rem] text-[#0E110F]/75 max-w-[34ch]">
                Plain-spoken episodes on building and operating founder-owned companies.
              </p>
              <span className="mt-2 inline-flex items-center gap-1 font-semibold text-[0.95rem] text-[#0E5A2A]">
                Listen to episodes
                <ArrowUpRight size={16} aria-hidden="true" />
              </span>
            </div>

            <div
              aria-hidden="true"
              className="flex items-center gap-[5px] h-[68px] shrink-0 px-2"
            >
              {WAVE_BARS.map((height, i) => (
                <span
                  key={i}
                  className="waveform-bar w-[5px] rounded-full bg-[#0E5A2A]"
                  style={{
                    height: `${height}%`,
                    animationDelay: `${i * 95}ms`,
                  }}
                />
              ))}
            </div>
          </a>

          {/* YouTube channel tile */}
          <a
            href={SITE_LINKS.youtube}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="Play"
            onPointerMove={tilt.onPointerMove}
            onPointerLeave={tilt.onPointerLeave}
            className="md:col-span-5 rounded-[28px] text-[#F1EFE8] p-7 sm:p-9 flex flex-col justify-between min-h-[190px] transition-transform duration-300 ease-out will-change-transform"
            style={{
              background: 'linear-gradient(135deg, #171C19 0%, #0E5A2A 100%)',
            }}
          >
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-display-tight text-[1.85rem] leading-[1.02]">
                YouTube channel
              </h3>
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#34D058] text-[#0E110F] shrink-0">
                <Play size={18} fill="currentColor" aria-hidden="true" />
              </span>
            </div>
            <p className="mt-4 text-[0.95rem] text-[#F1EFE8]/78">
              Long-form breakdowns, chalk talks, and business Q&amp;As.
            </p>
          </a>
        </div>
      </div>
    </section>
  );
}
