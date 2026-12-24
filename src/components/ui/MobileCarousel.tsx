"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface MobileCarouselProps {
  children: React.ReactNode[];
  className?: string;
  arrowTopClass?: string;
}

export function MobileCarousel({
  children,
  className = "",
  arrowTopClass = "top-1/2",
}: MobileCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(children.length > 1);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanPrev(scrollLeft > 8);
    setCanNext(scrollLeft + clientWidth < scrollWidth - 8);
  }, []);

  useEffect(() => {
    updateScrollState();
  }, [children.length, updateScrollState]);

  function scrollByCard(dir: -1 | 1) {
    const el = trackRef.current;
    if (!el) return;
    const step = el.clientWidth * 0.88;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  }

  return (
    <div className={`relative md:hidden ${className}`}>
      <div
        ref={trackRef}
        onScroll={updateScrollState}
        className="flex gap-3 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {children.map((child, idx) => (
          <div key={idx} className="w-[88%] shrink-0 snap-center">
            {child}
          </div>
        ))}
      </div>

      {canPrev && (
        <button
          type="button"
          onClick={() => scrollByCard(-1)}
          aria-label="Previous slide"
          className={`absolute left-2 ${arrowTopClass} -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/95 border border-[#e5e7eb] shadow-lg flex items-center justify-center text-[#181C12] active:scale-95 transition-transform`}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
      )}

      {canNext && (
        <button
          type="button"
          onClick={() => scrollByCard(1)}
          aria-label="Next slide"
          className={`absolute right-2 ${arrowTopClass} -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/95 border border-[#e5e7eb] shadow-lg flex items-center justify-center text-[#181C12] active:scale-95 transition-transform`}
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
