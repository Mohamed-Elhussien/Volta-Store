"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface ScrollRailProps {
  /** Accessible name of the scrolling list. */
  label: string;
  /** Title block shown on the left of the arrows. */
  heading: React.ReactNode;
  /** The <li> items of the rail. */
  children: React.ReactNode;
}

interface RailState {
  scrollable: boolean;
  canPrev: boolean;
  canNext: boolean;
  thumbWidth: number; // percent of the track
  thumbLeft: number; // percent of the track
}

const initial: RailState = { scrollable: false, canPrev: false, canNext: false, thumbWidth: 100, thumbLeft: 0 };

/** Horizontal rail with snapping, previous/next arrows and a progress line. */
export default function ScrollRail({ label, heading, children }: ScrollRailProps) {
  const rail = useRef<HTMLUListElement>(null);
  const frame = useRef(0);
  const [state, setState] = useState<RailState>(initial);

  const update = useCallback(() => {
    const el = rail.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const thumbWidth = Math.min(100, (el.clientWidth / el.scrollWidth) * 100);
    const progress = max > 0 ? el.scrollLeft / max : 0;
    setState({
      scrollable: max > 4,
      canPrev: el.scrollLeft > 4,
      canNext: el.scrollLeft < max - 4,
      thumbWidth,
      thumbLeft: progress * (100 - thumbWidth),
    });
  }, []);

  useEffect(() => {
    update();
    const el = rail.current;
    if (!el) return;
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, [update]);

  function handleScroll() {
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(update);
  }

  function scrollByCard(direction: 1 | -1) {
    const el = rail.current;
    if (!el) return;
    const card = el.querySelector("li");
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const step = card ? card.getBoundingClientRect().width + gap : el.clientWidth * 0.8;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: direction * step, behavior: reduceMotion ? "auto" : "smooth" });
  }

  const arrow =
    "grid h-12 w-12 place-items-center border border-ink transition-colors hover:bg-ink hover:text-paper disabled:cursor-not-allowed disabled:border-ink/20 disabled:text-ink/30 disabled:hover:bg-transparent disabled:hover:text-ink/30";

  return (
    <div>
      <div className="container-page flex items-end justify-between gap-6">
        <div>{heading}</div>
        {state.scrollable && (
          <div className="flex shrink-0 gap-2">
            <button type="button" className={arrow} onClick={() => scrollByCard(-1)} disabled={!state.canPrev} aria-label="Previous products">
              <ChevronLeft size={22} aria-hidden />
            </button>
            <button type="button" className={arrow} onClick={() => scrollByCard(1)} disabled={!state.canNext} aria-label="Next products">
              <ChevronRight size={22} aria-hidden />
            </button>
          </div>
        )}
      </div>

      {/* scroll-pl matches the left padding, so a snapped card lines up with the page content instead of the screen edge. */}
      <ul
        ref={rail}
        onScroll={handleScroll}
        tabIndex={0}
        aria-label={label}
        className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-pl-5 px-5 pb-2 [scrollbar-width:none] md:scroll-pl-10 md:px-10 xl:scroll-pl-[max(2.5rem,calc((100vw-1400px)/2+2.5rem))] xl:px-[max(2.5rem,calc((100vw-1400px)/2+2.5rem))] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </ul>

      {state.scrollable && (
        <div className="container-page mt-6" aria-hidden>
          <div className="relative h-0.5 bg-ink/15">
            <div
              className="absolute inset-y-0 bg-ink transition-[left] duration-150"
              style={{ width: `${state.thumbWidth}%`, left: `${state.thumbLeft}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
