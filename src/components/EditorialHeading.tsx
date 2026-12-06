"use client";

type EditorialHeadingProps = {
  primary: string;
  accent: string;
  as?: "h1" | "h2";
  align?: "center" | "left";
  tone?: "ivory" | "burgundy";
  underlineAccent?: boolean;
  className?: string;
};

export function EditorialHeading({
  primary,
  accent,
  as = "h2",
  align = "center",
  tone = "burgundy",
  underlineAccent = false,
  className = "",
}: EditorialHeadingProps) {
  const Tag = as;
  const isIvory = tone === "ivory";

  const primaryColor = isIvory ? "text-[#FFF1E6]" : "text-[#351018]";
  const accentColor = isIvory ? "text-[#FFF1E6]" : "text-[#570819]";
  const alignClass = align === "left" ? "text-left" : "text-center";

  return (
    <Tag className={`text-balance ${alignClass} ${className}`}>
      <span
        style={{ fontSize: "clamp(32px, 4.1vw, 54px)" }}
        className={`block font-manrope font-bold leading-[1.12] tracking-[-0.025em] ${primaryColor}`}
      >
        {primary}
      </span>
      <span
        style={{ fontSize: "clamp(44px, 5.6vw, 72px)" }}
        className={`mt-1 block font-instrument font-normal italic leading-[1.06] tracking-[-0.01em] ${accentColor}`}
      >
        <span className="relative inline-block sm:whitespace-nowrap">
          {accent}
          {underlineAccent && (
            <svg
              aria-hidden="true"
              viewBox="0 0 180 12"
              preserveAspectRatio="none"
              className="pointer-events-none absolute -bottom-1.5 left-0 h-2.5 w-full text-[#C69A83]"
            >
              <path
                d="M3,8.5 C52,2.5 128,2.5 177,7.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          )}
        </span>
      </span>
    </Tag>
  );
}
