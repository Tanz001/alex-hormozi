import { TESTIMONIAL_PLACEHOLDERS } from '../data/content';

const ROW_ONE = TESTIMONIAL_PLACEHOLDERS.slice(0, 6);
const ROW_TWO = TESTIMONIAL_PLACEHOLDERS.slice(6, 12);

function MarqueeRow({
  items,
  direction,
}: {
  items: typeof TESTIMONIAL_PLACEHOLDERS;
  direction: 'left' | 'right';
}) {
  const trackClass = direction === 'left' ? 'marquee-track-left' : 'marquee-track-right';

  return (
    <div className="marquee-viewport overflow-hidden">
      <div className={`${trackClass} gap-5 pr-5`}>
        {[...items, ...items].map((item, idx) => (
          <article
            key={`${item.id}-${idx}`}
            aria-hidden={idx >= items.length}
            className="w-[300px] sm:w-[340px] shrink-0 rounded-[20px] bg-[#171C19] border border-[#F1EFE8]/10 p-6 flex flex-col justify-between min-h-[148px]"
          >
            <p className="text-[0.98rem] leading-[1.45] text-[#F1EFE8]/80">
              {item.text}
            </p>
            <span className="mt-4 text-[0.82rem] text-[#F1EFE8]/45">{item.slot}</span>
          </article>
        ))}
      </div>
    </div>
  );
}

export function WallOfProof() {
  return (
    <section
      aria-label="Testimonials placeholder"
      className="grain-surface bg-[#0E110F] text-[#F1EFE8] py-16 md:py-24 overflow-hidden"
    >
      <div className="grid-container mb-10">
        <h2 className="archivo-morph text-[clamp(2rem,4.5vw,3.5rem)] leading-[0.98] text-[#F1EFE8]">
          Wall of proof.
        </h2>
        <p className="mt-2 text-[0.98rem] text-[#F1EFE8]/62">
          Twelve reserved slots for verified founder stories. No invented quotes.
        </p>
      </div>

      <div className="flex flex-col gap-5">
        <MarqueeRow items={ROW_ONE} direction="left" />
        <MarqueeRow items={ROW_TWO} direction="right" />
      </div>
    </section>
  );
}
