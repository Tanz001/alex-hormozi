import { useRef } from 'react';
import { FOOTER_LINKS } from '../data/content';
import { isTouchDevice, prefersReducedMotion } from '../lib/motion';

const WORDMARK_LETTERS = 'HORMOZI'.split('');

export function Footer() {
  const wordRef = useRef<HTMLDivElement | null>(null);

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion() || isTouchDevice() || e.pointerType !== 'mouse') return;
    const container = wordRef.current;
    if (!container) return;
    const spans = container.querySelectorAll<HTMLSpanElement>('[data-letter]');
    spans.forEach((span) => {
      const rect = span.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
      const proximity = Math.max(0, 1 - dist / 240);
      span.style.color = proximity > 0.15 ? `rgba(52, 208, 88, ${proximity})` : 'transparent';
      span.style.webkitTextStrokeColor =
        proximity > 0.25 ? '#34D058' : 'rgba(241, 239, 232, 0.24)';
    });
  };

  const onPointerLeave = () => {
    const container = wordRef.current;
    if (!container) return;
    const spans = container.querySelectorAll<HTMLSpanElement>('[data-letter]');
    spans.forEach((span) => {
      span.style.color = 'transparent';
      span.style.webkitTextStrokeColor = 'rgba(241, 239, 232, 0.24)';
    });
  };

  return (
    <footer className="grain-surface relative overflow-hidden bg-[#0E110F] text-[#F1EFE8] pt-16 md:pt-24">
      <div className="grid-container relative z-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-12 border-b border-[#F1EFE8]/12">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-3">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[0.95rem] font-medium text-[#F1EFE8]/78 hover:text-[#34D058] transition-colors min-h-[44px] inline-flex items-center"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <p className="mt-6 text-[0.875rem] text-[#F1EFE8]/56 max-w-[60ch]">
          Unofficial concept design. Not affiliated with Alex Hormozi, Acquisition.com or Skool.
        </p>
      </div>

      {/* Giant outline wordmark bleeding off bottom edge */}
      <div
        ref={wordRef}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        aria-hidden="true"
        className="mt-8 md:mt-12 -mb-[0.18em] flex justify-center select-none overflow-hidden px-2"
      >
        <div className="flex items-baseline whitespace-nowrap font-display-tight text-[18vw] leading-[0.82] tracking-[-0.03em]">
          {WORDMARK_LETTERS.map((letter, idx) => (
            <span
              key={`${letter}-${idx}`}
              data-letter
              className="inline-block transition-colors duration-200 ease-out"
              style={{
                color: 'transparent',
                WebkitTextStroke: '1.5px rgba(241, 239, 232, 0.24)',
              }}
            >
              {letter}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
