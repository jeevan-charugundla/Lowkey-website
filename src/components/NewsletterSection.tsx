"use client";

import { useState, type FormEvent } from "react";
import { EditorialHeading } from "@/components/EditorialHeading";
import {
  ArrowRight,
  BookOpen,
  Check,
  Gift,
  Mail,
  Sparkles,
} from "lucide-react";

const HIGHLIGHTS = [
  { icon: Sparkles, label: "New launches" },
  { icon: BookOpen, label: "Care tips & guides" },
  { icon: Gift, label: "Exclusive updates" },
] as const;

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;

    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("error");
      setFeedback("Please enter a valid email address.");
      return;
    }

    setStatus("loading");
    setFeedback("");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });

      const data = (await response.json()) as {
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        setStatus("error");
        setFeedback(
          data.error ?? "Unable to subscribe right now. Please try again.",
        );
        return;
      }

      setStatus("success");
      setFeedback(data.message ?? "You're on the list. Talk soon!");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again.");
    }
  }

  return (
    <section
      aria-label="Newsletter signup"
      style={{
        background:
          "radial-gradient(circle at 18% 20%, rgba(87, 8, 25, 0.72), transparent 52%), radial-gradient(circle at 84% 72%, rgba(53, 16, 24, 0.65), transparent 55%), #48202B",
      }}
      className="relative w-full overflow-hidden pb-28 pt-20 text-[#F7EBDD] sm:pb-32 sm:pt-24 lg:pb-36 lg:pt-28"
    >
      {/* Top-left subtle abstract curve */}
      <svg
        aria-hidden="true"
        viewBox="0 0 260 160"
        className="pointer-events-none absolute left-0 top-0 hidden h-36 w-56 select-none opacity-35 md:block"
      >
        <path
          d="M0 0 H240 C175 65, 95 110, 0 140 Z"
          fill="#570819"
        />
      </svg>

      {/* Bottom-left subtle burgundy floral accent */}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 240"
        className="pointer-events-none absolute -left-8 bottom-0 hidden h-52 w-44 select-none opacity-80 md:block lg:left-0 lg:h-60 lg:w-52"
      >
        <path
          d="M16 232 C32 178, 80 138, 126 112 C106 150, 82 198, 40 240 Z"
          fill="#570819"
        />
        <path
          d="M-8 164 C36 140, 86 138, 122 112 C86 108, 38 114, -10 138 Z"
          fill="#48202B"
        />
        <path
          d="M28 110 C64 96, 100 98, 126 112 C98 78, 60 66, 24 84 Z"
          fill="#6C1427"
        />
        <circle cx="144" cy="176" r="4" fill="#F7EBDD" opacity="0.35" />
      </svg>

      {/* Bottom-right subtle skincare cream & dewdrop accent */}
      <svg
        aria-hidden="true"
        viewBox="0 0 240 220"
        className="pointer-events-none absolute -right-4 bottom-0 hidden h-48 w-48 select-none md:block lg:right-0 lg:h-56 lg:w-56"
      >
        <path
          d="M46 216 C92 170, 156 138, 232 132 C218 178, 166 210, 96 220 Z"
          fill="#F7EBDD"
          opacity="0.92"
        />
        <path
          d="M72 216 C114 182, 170 156, 232 150"
          stroke="#C69A83"
          strokeWidth="1.5"
          opacity="0.45"
          fill="none"
        />
        <circle
          cx="144"
          cy="128"
          r="10"
          fill="#F7EBDD"
          opacity="0.28"
          stroke="#F7EBDD"
          strokeWidth="1"
        />
        <circle
          cx="188"
          cy="104"
          r="5"
          fill="#F7EBDD"
          opacity="0.24"
          stroke="#F7EBDD"
          strokeWidth="1"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[740px] px-5 text-center sm:px-8">
        <div className="flex items-center justify-center gap-3.5">
          <span className="h-px w-8 bg-[#C69A83]/50" aria-hidden="true" />
          <span className="font-manrope text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F7EBDD]/85">
            A NOTE FROM LOWKEY
          </span>
          <span className="h-px w-8 bg-[#C69A83]/50" aria-hidden="true" />
        </div>

        <EditorialHeading
          as="h2"
          align="center"
          tone="ivory"
          primary="Good things,"
          accent="in your inbox."
          underlineAccent
          className="mt-3.5"
        />

        <p className="mx-auto mt-3.5 max-w-[470px] font-manrope text-[14.5px] leading-[1.7] text-[#F7EBDD]/80 sm:text-[15.5px]">
          New finds, little rituals, expert care tips and thoughtful updates.
          Nothing too loud.
        </p>

        {status === "success" ? (
          <div
            role="status"
            className="mx-auto mt-8 inline-flex items-center gap-2.5 rounded-full bg-[#F7EBDD] px-6 py-3.5 font-manrope text-[13.5px] font-semibold text-[#570819] shadow-[0_12px_30px_rgba(16,4,8,0.28)]"
          >
            <Check size={17} />
            <span>{feedback}</span>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mx-auto mt-8 flex max-w-[580px] flex-col gap-2.5 rounded-[26px] border border-[#F7EBDD]/25 bg-[#F7EBDD]/[0.1] p-2 shadow-[0_14px_36px_rgba(16,4,8,0.26)] backdrop-blur-md sm:flex-row sm:items-center sm:rounded-full"
          >
            <div className="flex flex-1 items-center gap-3 px-4 py-2 sm:py-0">
              <Mail
                size={18}
                className="shrink-0 text-[#F7EBDD]/85"
                strokeWidth={1.7}
              />
              <input
                type="email"
                required
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (status === "error") {
                    setStatus("idle");
                    setFeedback("");
                  }
                }}
                placeholder="Your email address"
                aria-label="Email address"
                className="w-full border-0 bg-transparent font-manrope text-[14px] text-[#F7EBDD] outline-none placeholder:text-[#F7EBDD]/60"
              />
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F7EBDD] px-7 py-3.5 font-manrope text-[12px] font-semibold uppercase tracking-[0.12em] text-[#570819] transition-colors duration-200 hover:bg-white disabled:opacity-60"
            >
              <span>{status === "loading" ? "Sending..." : "Sign me up"}</span>
              <ArrowRight size={15} />
            </button>
          </form>
        )}

        {status === "error" && feedback && (
          <p
            role="alert"
            className="mt-3 font-manrope text-[12.5px] font-medium text-[#C69A83]"
          >
            {feedback}
          </p>
        )}

        {/* Three Value Highlights */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 font-manrope text-[12.5px] font-medium text-[#F7EBDD]/85 sm:gap-x-7">
          {HIGHLIGHTS.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="flex items-center gap-2.5">
                {index > 0 && (
                  <span
                    aria-hidden="true"
                    className="mr-2.5 hidden h-3.5 w-px bg-[#F7EBDD]/25 sm:inline-block"
                  />
                )}
                <Icon size={15} className="text-[#F7EBDD]" strokeWidth={1.7} />
                <span>{item.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Organic wave divider separating newsletter from footer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 w-full leading-none"
      >
        <svg
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          className="block h-14 w-full sm:h-20 lg:h-[88px]"
        >
          <path
            d="M0,44 C190,82 370,6 575,38 C780,70 970,12 1170,42 C1295,60 1385,50 1440,32 L1440,90 L0,90 Z"
            fill="#351018"
          />
          <path
            d="M0,44 C190,82 370,6 575,38 C780,70 970,12 1170,42 C1295,60 1385,50 1440,32"
            fill="none"
            stroke="#E2B9A6"
            strokeOpacity="0.82"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </section>
  );
}
