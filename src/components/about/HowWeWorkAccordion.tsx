"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { DENTIX_EASE } from "@/components/ui/MotionPrimitives";
import { getOptimizedCloudinaryUrl } from "@/lib/cloudinary-url";

export interface HowWeWorkStep {
  step?: string;
  title: string;
  description: string;
  image_url?: string | null;
  image_public_id?: string | null;
  bullets?: string[];
}

export function HowWeWorkAccordion({
  eyebrow,
  title,
  steps,
}: {
  eyebrow?: string | null;
  title?: string | null;
  steps: HowWeWorkStep[];
}) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  if (steps.length === 0) return null;

  return (
    <section className="rounded-[24px] bg-white p-6 sm:p-10 lg:p-14 space-y-10">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f5f5f5] text-xs font-semibold text-[#181C12]">
          <span className="w-2 h-2 rounded-full bg-[#C7EF54]" />
          <span>{eyebrow || "How We Work"}</span>
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-semibold tracking-[-0.03em] text-[#181C12]">
          {title || "What Sets Us Apart"}
        </h2>
      </div>

      <div className="divide-y divide-[#e5e7eb] w-full">
        {steps.map((item, idx) => {
          const isOpen = openIndex === idx;
          const imgSrc = item.image_url
            ? getOptimizedCloudinaryUrl(item.image_url, { width: 900 })
            : "/images/demo/cta-inspection.jpg";

          return (
            <div key={idx} className="py-5 sm:py-6">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                aria-expanded={isOpen}
                className={`w-full text-left flex items-start sm:items-center justify-between group ${
                  isOpen ? "gap-0 sm:gap-5" : "gap-4 sm:gap-5"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8 flex-1">
                  {/* Thumbnail when collapsed, full image when expanded */}
                  <motion.div
                    layout
                    transition={{ duration: 0.35, ease: DENTIX_EASE }}
                    className={`overflow-hidden rounded-[16px] bg-[#f5f5f5] shrink-0 ${
                      isOpen
                        ? "w-full sm:w-[300px] lg:w-[340px] h-[200px] sm:h-[220px]"
                        : "w-32 sm:w-40 h-20 sm:h-24"
                    }`}
                  >
                    <img
                      src={imgSrc}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </motion.div>

                  <div className="flex-1 space-y-1.5">
                    {item.step && (
                      <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#52525b]">
                        {item.step}
                      </p>
                    )}
                    <h3 className="text-xl sm:text-2xl lg:text-[28px] font-semibold tracking-tight text-[#181C12]">
                      {item.title}
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3, ease: DENTIX_EASE }}
                          className="overflow-hidden pt-2 space-y-3"
                        >
                          <p className="text-sm sm:text-[15px] text-[#52525b] leading-relaxed">
                            {item.description}
                          </p>
                          {item.bullets && item.bullets.length > 0 && (
                            <ul className="space-y-2 pt-1">
                              {item.bullets.map((b, bi) => (
                                <li
                                  key={bi}
                                  className="flex items-center gap-2.5 text-xs sm:text-sm text-[#181C12]"
                                >
                                  <span className="w-4 h-4 rounded-full bg-[#f5f5f5] border border-[#e5e7eb] flex items-center justify-center shrink-0">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#4A5E00]" />
                                  </span>
                                  <span>{b}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Right + / - Circle (hidden on mobile when expanded so image is full-width) */}
                <span
                  className={`w-9 h-9 rounded-full border border-[#e5e7eb] bg-[#f5f5f5] group-hover:bg-[#C7EF54] group-hover:border-[#B3DC3E] items-center justify-center text-[#181C12] transition-colors shrink-0 mt-1 sm:mt-0 ${
                    isOpen ? "hidden sm:flex" : "flex"
                  }`}
                >
                  {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </span>
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
