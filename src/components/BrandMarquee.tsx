"use client";

const MARQUEE_MESSAGES = [
  "A LITTLE SOMETHING FOR YOURSELF",
  "DISCOVER YOUR EVERYDAY ESSENTIALS",
  "BEAUTY • HEALTHCARE • WELLNESS",
  "EVERYDAY CARE, MADE SIMPLE",
] as const;

function MarqueeSequence({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div
      aria-hidden={ariaHidden}
      className="flex shrink-0 items-center"
    >
      {[0, 1].map((repeatIndex) => (
        <div key={repeatIndex} className="flex shrink-0 items-center">
          {MARQUEE_MESSAGES.map((message, index) => (
            <div
              key={`${repeatIndex}-${index}`}
              className="flex shrink-0 items-center"
            >
              <span className="whitespace-nowrap px-5 font-manrope text-[11px] font-medium uppercase tracking-[1.5px] text-[#F7EBDD] sm:px-7 sm:text-[12px] lg:px-9 lg:text-[13px]">
                {message}
              </span>
              <span
                aria-hidden="true"
                className="select-none text-[11px] text-[#C69A83] sm:text-[12px]"
              >
                ✦
              </span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export function BrandMarquee() {
  return (
    <section
      aria-label="LOWKEY brand highlights"
      className="marquee-root relative w-full overflow-hidden bg-[#570819]"
    >
      <div className="flex h-[50px] w-full items-center md:h-[56px] lg:h-[64px]">
        <div className="marquee-track items-center">
          <MarqueeSequence />
          <MarqueeSequence ariaHidden />
        </div>
      </div>
    </section>
  );
}
