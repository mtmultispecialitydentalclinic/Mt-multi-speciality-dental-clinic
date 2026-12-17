"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Minus, Plus } from "lucide-react";
import { DENTIX_EASE, RevealBlock } from "@/components/ui/MotionPrimitives";
import type { Treatment } from "@/types/database";

const ANCHOR_ITEMS = [
  { id: "service-benefits", label: "Benefits" },
  { id: "ideal-candidate", label: "Ideal Candidate" },
  { id: "process-overview", label: "Process Overview" },
  { id: "service-pricing", label: "Pricing" },
];

export function ServiceDetailBody({ treatment }: { treatment: Treatment }) {
  const [activeAnchor, setActiveAnchor] = useState("service-benefits");

  useEffect(() => {
    const elements = ANCHOR_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible?.target?.id) {
          setActiveAnchor(visible.target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const benefits = Array.isArray(treatment.benefits) ? treatment.benefits : [];
  const idealCandidates = Array.isArray(treatment.ideal_candidate) ? treatment.ideal_candidate : [];
  const processSteps = Array.isArray(treatment.process_overview) ? treatment.process_overview : [];
  const pricing = Array.isArray(treatment.pricing_info) ? treatment.pricing_info : [];

  return (
    <section className="rounded-[24px] bg-white p-6 sm:p-10 lg:p-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Sticky Sidebar Navigation (~25%) with Scroll-Spy */}
        <aside className="lg:col-span-3 lg:sticky lg:top-28 space-y-1.5">
          {ANCHOR_ITEMS.map((item) => {
            const active = activeAnchor === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActiveAnchor(item.id)}
                className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  active
                    ? "text-[#4A5E00] font-semibold bg-[#F4FBE3]"
                    : "text-[#52525b] hover:text-[#181C12] hover:bg-[#f5f5f5]"
                }`}
              >
                {active && <ArrowRight className="w-3.5 h-3.5 shrink-0" />}
                <span>{item.label}</span>
              </a>
            );
          })}
        </aside>

        {/* Right Content Column (~75%) */}
        <div className="lg:col-span-9 divide-y divide-[#e5e7eb]">
          {/* 1. Benefits */}
          <RevealBlock className="pb-12">
            <div id="service-benefits" className="scroll-mt-28 space-y-5">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f5f5f5] text-xs font-semibold text-[#181C12]">
                <span className="w-2 h-2 rounded-full bg-[#C7EF54]" />
                <span>Benefits</span>
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-semibold tracking-tight text-[#181C12]">
                Why {treatment.name.toLowerCase()} is a trusted choice
              </h2>
              {treatment.detailed_description && (
                <p className="text-sm sm:text-base text-[#52525b] leading-relaxed whitespace-pre-line">
                  {treatment.detailed_description}
                </p>
              )}
              {benefits.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {benefits.map((b, i) => (
                    <div key={i} className="rounded-2xl bg-[#f5f5f5] p-5 space-y-1.5">
                      <h3 className="font-semibold text-sm text-[#181C12]">{b.title}</h3>
                      <p className="text-xs text-[#52525b] leading-relaxed">{b.description}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </RevealBlock>

          {/* 2. Ideal Candidate */}
          <RevealBlock className="py-12">
            <div id="ideal-candidate" className="scroll-mt-28 space-y-5">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f5f5f5] text-xs font-semibold text-[#181C12]">
                <span className="w-2 h-2 rounded-full bg-[#C7EF54]" />
                <span>Ideal Candidate</span>
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-semibold tracking-tight text-[#181C12]">
                Is {treatment.name.toLowerCase()} right for you?
              </h2>
              {idealCandidates.length > 0 ? (
                <ul className="space-y-3">
                  {idealCandidates.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-[#181C12]">
                      <CheckCircle2 className="w-4 h-4 text-[#4A5E00] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-[#52525b]">
                  Add ideal candidate details for this service in Admin → Services.
                </p>
              )}
            </div>
          </RevealBlock>

          {/* 3. Process Overview */}
          <RevealBlock className="py-12">
            <div id="process-overview" className="scroll-mt-28 space-y-5">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f5f5f5] text-xs font-semibold text-[#181C12]">
                <span className="w-2 h-2 rounded-full bg-[#C7EF54]" />
                <span>Process Overview</span>
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-semibold tracking-tight text-[#181C12]">
                How the process works
              </h2>
              {processSteps.length > 0 ? (
                <div className="space-y-3">
                  {processSteps.map((st, i) => (
                    <div key={i} className="rounded-2xl bg-[#f5f5f5] p-6 space-y-1.5">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#4A5E00]">
                        {st.step || `Step ${i + 1}`}
                      </span>
                      <h3 className="text-base sm:text-lg font-semibold text-[#181C12]">{st.title}</h3>
                      <p className="text-sm text-[#52525b] leading-relaxed">{st.description}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-[#52525b]">
                  Add process steps for this service in Admin → Services.
                </p>
              )}
            </div>
          </RevealBlock>

          {/* 4. Pricing */}
          <RevealBlock className="pt-12">
            <div id="service-pricing" className="scroll-mt-28 space-y-5">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f5f5f5] text-xs font-semibold text-[#181C12]">
                <span className="w-2 h-2 rounded-full bg-[#C7EF54]" />
                <span>Pricing</span>
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-semibold tracking-tight text-[#181C12]">
                Transparent Treatment Pricing
              </h2>
              {pricing.length > 0 ? (
                <div className="divide-y divide-[#e5e7eb]">
                  {pricing.map((p, i) => (
                    <div
                      key={i}
                      className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div className="border-l-2 border-[#C7EF54] pl-3">
                        <p className="font-semibold text-sm sm:text-base text-[#181C12]">{p.item}</p>
                        {p.note && <p className="text-xs text-[#52525b]">{p.note}</p>}
                      </div>
                      <span className="text-base font-bold text-[#181C12]">{p.price}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-[#52525b]">
                  Add pricing items for this service in Admin → Services.
                </p>
              )}
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}

export function ServiceFaqSection({
  faqs,
}: {
  faqs: Array<{ question: string; answer: string }>;
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  if (faqs.length === 0) return null;

  return (
    <section className="rounded-[24px] bg-white p-6 sm:p-10 lg:p-14 space-y-8">
      <div className="text-center space-y-2.5">
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f5f5f5] text-xs font-semibold text-[#181C12]">
          <span className="w-2 h-2 rounded-full bg-[#C7EF54]" />
          <span>Common Questions</span>
        </span>
        <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#181C12]">
          Frequently Asked <span className="text-[#4A5E00]">Questions</span>
        </h2>
      </div>

      <div className="max-w-3xl mx-auto space-y-3">
        {faqs.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={idx}
              className="rounded-2xl bg-[#f5f5f5] border border-[#e5e7eb] px-6 py-4"
            >
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full flex items-center justify-between gap-4 text-left"
              >
                <span className="text-sm sm:text-base font-medium text-[#181C12]">
                  {item.question}
                </span>
                <span className="w-8 h-8 rounded-full bg-[#F4FBE3] text-[#4A5E00] flex items-center justify-center shrink-0">
                  {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25, ease: DENTIX_EASE }}
                    className="overflow-hidden"
                  >
                    <p className="pt-3 text-sm text-[#52525b] leading-relaxed">{item.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
