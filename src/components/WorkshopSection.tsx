import { ArrowUpRight } from 'lucide-react';
import { SITE_LINKS } from '../data/content';

const BARCODE_WIDTHS = [3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 1, 2, 3, 1, 2, 1, 3, 2, 1, 4, 2, 1, 2];

export function WorkshopSection() {
  return (
    <section
      id="workshop"
      className="grain-surface bg-[#0E110F] text-[#F1EFE8] py-16 md:py-24"
    >
      <div className="grid-container">
        <div className="group relative flex flex-col md:flex-row items-stretch max-w-[1160px] mx-auto">
          {/* Main ticket body */}
          <div className="flex-1 rounded-t-[28px] md:rounded-l-[28px] md:rounded-tr-none bg-[#0E5A2A] p-8 sm:p-11 lg:p-14 flex flex-col justify-between">
            <div>
              <span className="text-[0.9rem] font-medium text-[#D9F7DF]">
                Las Vegas
              </span>
              <h2 className="mt-2 font-display-tight text-[clamp(2.2rem,5vw,4.2rem)] leading-[0.95] text-[#F1EFE8]">
                Live scaling workshop, Las Vegas
              </h2>
              <p className="mt-4 text-[1.05rem] text-[#F1EFE8]/82 max-w-[44ch]">
                Dates: check his site
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <a
                href={SITE_LINKS.workshop}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-green"
              >
                See the next workshop
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Perforation divider */}
          <div
            aria-hidden="true"
            className="ticket-perf h-[16px] w-full md:h-auto md:w-[16px] bg-[#0E5A2A] shrink-0 relative z-10"
          />

          {/* Tear-off stub */}
          <div className="md:w-[260px] shrink-0 rounded-b-[28px] md:rounded-r-[28px] md:rounded-bl-none bg-[#124B27] p-7 sm:p-9 flex flex-row md:flex-col items-center md:items-start justify-between gap-6 origin-top-left transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-[4deg]">
            <div className="flex flex-col gap-1">
              <span className="text-[0.8rem] text-[#D9F7DF]/80">Admit one</span>
              <span className="font-display-tight text-[1.35rem] leading-tight text-[#F1EFE8]">
                Las Vegas
              </span>
              <span className="text-[0.85rem] text-[#F1EFE8]/72">
                Dates: check his site
              </span>
            </div>

            {/* Minimal typographic barcode */}
            <div
              aria-hidden="true"
              className="flex items-stretch gap-[3px] h-[54px] md:h-[64px] md:w-full"
            >
              {BARCODE_WIDTHS.map((w, i) => (
                <span
                  key={i}
                  className="bg-[#F1EFE8]/85 rounded-[1px]"
                  style={{ width: `${w * 2}px` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
