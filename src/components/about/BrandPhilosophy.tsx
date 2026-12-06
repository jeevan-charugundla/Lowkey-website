"use client";

import { EditorialHeading } from "@/components/EditorialHeading";

export function BrandPhilosophy() {
  return (
    <section
      aria-label="Our Brand Philosophy"
      className="relative w-full overflow-hidden bg-[#48202B] py-14 text-[#F7EBDD] sm:py-16 lg:py-20"
    >
      {/* Subtle decorative floral shadows */}
      <svg
        aria-hidden="true"
        viewBox="0 0 180 180"
        className="pointer-events-none absolute -left-8 top-0 h-44 w-44 opacity-15"
      >
        <path
          d="M12 160 C42 120, 86 92, 138 72 C104 114, 68 144, 24 170 Z"
          fill="#F7EBDD"
        />
        <path
          d="M-10 95 C26 78, 72 74, 114 58 C78 52, 34 56, -12 72 Z"
          fill="#F7EBDD"
        />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 180 180"
        className="pointer-events-none absolute -right-8 bottom-0 h-44 w-44 rotate-180 opacity-15"
      >
        <path
          d="M12 160 C42 120, 86 92, 138 72 C104 114, 68 144, 24 170 Z"
          fill="#F7EBDD"
        />
        <path
          d="M-10 95 C26 78, 72 74, 114 58 C78 52, 34 56, -12 72 Z"
          fill="#F7EBDD"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[780px] px-5 text-center sm:px-8">
        <EditorialHeading
          as="h2"
          align="center"
          tone="ivory"
          primary="Thoughtful care,"
          accent="for everyday life."
        />
        <p className="mx-auto mt-4 max-w-[580px] font-manrope text-[14.5px] leading-[1.7] text-[#F7EBDD]/85 sm:text-[15.5px]">
          LOWKEY brings together simple skincare and everyday healthcare
          essentials so you can take care of yourself, your way.
        </p>
      </div>
    </section>
  );
}
