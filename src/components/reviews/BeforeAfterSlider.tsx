"use client";

import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

type BeforeAfterSliderProps = {
  beforeSrc?: string;
  afterSrc?: string;
  beforeAlt?: string;
  afterAlt?: string;
};

export function BeforeAfterSlider({
  beforeSrc = "/images/lowkey-before-concept.jpg",
  afterSrc = "/images/lowkey-after-concept.jpg",
  beforeAlt = "Illustrative before skincare concept preview",
  afterAlt = "Illustrative after skincare concept preview",
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const demoPlayedRef = useRef(false);
  const demoRafRef = useRef<number | null>(null);
  const interactedRef = useRef(false);

  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const cancelDemo = useCallback(() => {
    if (demoRafRef.current !== null) {
      window.cancelAnimationFrame(demoRafRef.current);
      demoRafRef.current = null;
    }
  }, []);

  const markInteracted = useCallback(() => {
    cancelDemo();
    if (!interactedRef.current) {
      interactedRef.current = true;
      setHasInteracted(true);
    }
  }, [cancelDemo]);

  // Gentle one-time sweep when first entering viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || demoPlayedRef.current || interactedRef.current) {
          return;
        }
        demoPlayedRef.current = true;
        observer.disconnect();

        const duration = 1400;
        const startTime = performance.now();

        const tick = (now: number) => {
          if (interactedRef.current) return;
          const t = Math.min(1, (now - startTime) / duration);
          // Smooth sine-based left-right-center nudge: 50 -> 38 -> 62 -> 50
          const offset = -Math.sin(t * Math.PI * 2) * 12;
          setPosition(50 + offset);
          if (t < 1) {
            demoRafRef.current = window.requestAnimationFrame(tick);
          } else {
            setPosition(50);
            demoRafRef.current = null;
          }
        };

        demoRafRef.current = window.requestAnimationFrame(tick);
      },
      { threshold: 0.35 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelDemo();
    };
  }, [cancelDemo]);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(0, Math.min(100, pct)));
  }, []);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    markInteracted();
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
    updateFromClientX(event.clientX);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(event.clientX);
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (dragging) {
      event.currentTarget.releasePointerCapture(event.pointerId);
      setDragging(false);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 10 : 4;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      markInteracted();
      setPosition((prev) => Math.max(0, prev - step));
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      markInteracted();
      setPosition((prev) => Math.min(100, prev + step));
    } else if (event.key === "Home") {
      event.preventDefault();
      markInteracted();
      setPosition(0);
    } else if (event.key === "End") {
      event.preventDefault();
      markInteracted();
      setPosition(100);
    }
  };

  return (
    <div className="w-full">
      <div
        ref={containerRef}
        role="slider"
        tabIndex={0}
        aria-label="Before and after comparison slider. Use left and right arrow keys or drag horizontally."
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        className="relative aspect-square w-full cursor-ew-resize touch-none select-none overflow-hidden rounded-[22px] border border-[#E8DCE0] bg-[#EADCD7] shadow-[0_12px_30px_rgba(53,16,24,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#570819] sm:aspect-[5/4.4]"
      >
        {/* Base Layer: Before */}
        <img
          src={beforeSrc}
          alt={beforeAlt}
          draggable={false}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />

        {/* Top Layer: After (clipped dynamically, identical box) */}
        <div
          aria-hidden="true"
          style={{ clipPath: `inset(0 0 0 ${position}%)` }}
          className="pointer-events-none absolute inset-0"
        >
          <img
            src={afterSrc}
            alt={afterAlt}
            draggable={false}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Labels */}
        <span className="pointer-events-none absolute left-3.5 top-3.5 rounded-full bg-[#351018]/75 px-3 py-1 font-manrope text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F7EBDD] backdrop-blur-sm">
          BEFORE
        </span>
        <span className="pointer-events-none absolute right-3.5 top-3.5 rounded-full bg-[#570819]/85 px-3 py-1 font-manrope text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F7EBDD] backdrop-blur-sm">
          AFTER
        </span>

        {/* Honest illustrative label */}
        <span className="pointer-events-none absolute bottom-3 left-3.5 rounded-full bg-[#F8F3F5]/90 px-3 py-1 font-manrope text-[10px] font-medium text-[#351018]">
          Illustrative concept preview
        </span>

        {/* Subtle directional arrows near bottom */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 right-3.5 flex items-center gap-1.5 rounded-full border border-[#570819]/15 bg-[#FFFCF7]/90 px-2.5 py-1 text-[#570819] shadow-sm"
        >
          <ArrowLeft size={12} strokeWidth={2} />
          <span className="font-manrope text-[9.5px] font-semibold uppercase tracking-[0.12em]">
            Drag
          </span>
          <ArrowRight size={12} strokeWidth={2} />
        </div>

        {/* Divider line + Floating Tooltip + Draggable Handle */}
        <div
          style={{ left: `${position}%` }}
          className="pointer-events-none absolute inset-y-0 z-10 w-[2px] -translate-x-1/2 bg-[#FFFCF7]/95 shadow-[0_0_10px_rgba(53,16,24,0.35)]"
        >
          {/* Floating rounded ivory tooltip above handle */}
          <div
            aria-hidden={hasInteracted}
            className={`absolute bottom-[calc(50%+30px)] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#570819]/15 bg-[#FFFCF7]/95 px-3.5 py-1.5 font-manrope text-[11.5px] font-semibold text-[#570819] shadow-[0_8px_20px_rgba(53,16,24,0.16)] transition-all duration-300 ${
              hasInteracted ? "translate-y-1 opacity-0" : "translate-y-0 opacity-100"
            }`}
          >
            ☝ Slide to see the difference
          </div>

          <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#570819]/20 bg-[#FFFCF7] text-[#570819] shadow-[0_4px_14px_rgba(53,16,24,0.22)]">
            <ChevronLeft size={14} className="-mr-0.5" />
            <ChevronRight size={14} className="-ml-0.5" />
          </div>
        </div>
      </div>
    </div>
  );
}
