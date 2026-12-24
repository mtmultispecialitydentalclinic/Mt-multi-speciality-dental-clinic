"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  Gift,
  Image as ImageIcon,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
} from "lucide-react";
import {
  AnimatedCounter,
  BeforeAfterSlider,
  DentixButton,
  DENTIX_EASE,
  GoogleReviewBadge,
  RevealBlock,
  ScrollRevealStatement,
  StaggerCard,
  StaggerContainer,
} from "@/components/ui/MotionPrimitives";
import { MobileCarousel } from "@/components/ui/MobileCarousel";
import { getOptimizedCloudinaryUrl } from "@/lib/cloudinary-url";
import { buildWhatsAppClickToChatUrl, renderWhatsAppTemplate } from "@/lib/whatsapp";
import type {
  Doctor,
  GalleryItem,
  HomepageSection,
  Testimonial,
  Treatment,
  WebsiteSettings,
  WhatsAppSettings,
} from "@/types/database";

interface HomepageRendererProps {
  settings: WebsiteSettings;
  sections: HomepageSection[];
  doctors: Doctor[];
  treatments: Treatment[];
  testimonials: Testimonial[];
  gallery: GalleryItem[];
  whatsapp: WhatsAppSettings;
}

export function HomepageRenderer({
  settings,
  sections,
  doctors,
  treatments,
  testimonials,
  gallery,
  whatsapp,
}: HomepageRendererProps) {
  const prefersReduced = useReducedMotion();
  const visibleSections = sections.filter((s) => s.is_visible);
  const waTargetPhone = whatsapp.whatsapp_number || settings.whatsapp_number;

  return (
    <div className="flex flex-col w-full px-3 gap-3 pb-3 bg-[#f5f5f5]">
      {visibleSections.map((section) => {
        /* 1. HERO SECTION (Exact Dentix 72px Manrope H1, full-bleed photo, dark left overlay, white-hover Book Online, bottom-left Google Review pill) */
        if (section.section_key === "hero") {
          const heroJson = (section.content_json || {}) as {
            review_rating?: string;
            review_count?: string;
            show_stars?: boolean;
            overlay_strength?: "light" | "medium" | "strong";
            focal_position?: string;
            mobile_image_url?: string;
          };
          const heroImg = section.image_url
            ? getOptimizedCloudinaryUrl(section.image_url, { width: 1800 })
            : "/images/hero-dental-temp.jpg";
          const mobileHeroImg = heroJson.mobile_image_url
            ? getOptimizedCloudinaryUrl(heroJson.mobile_image_url, { width: 900 })
            : "";
          const focalClass = heroJson.focal_position || "object-right";
          const overlayClass =
            heroJson.overlay_strength === "strong"
              ? "from-[#111814]/85 via-[#111814]/50 to-transparent"
              : heroJson.overlay_strength === "light"
              ? "from-[#111814]/55 via-[#111814]/20 to-transparent"
              : "from-[#111814]/75 via-[#111814]/38 to-transparent";
          const rating = heroJson.review_rating || "4.8";
          const reviewCount = heroJson.review_count || section.trust_text || "168 Reviews on Google";
          const showStars = heroJson.show_stars !== false;

          return (
            <section key={section.id} className="pt-2">
              <div className="relative w-full rounded-[20px] sm:rounded-[24px] overflow-hidden min-h-[calc(100svh-104px)] sm:aspect-auto sm:min-h-[590px] lg:min-h-[620px] flex flex-col justify-between bg-[#1e261f]">
                <picture className="contents">
                  {mobileHeroImg && (
                    <source media="(max-width: 639px)" srcSet={mobileHeroImg} />
                  )}
                  <motion.img
                    initial={prefersReduced ? false : { scale: 1.04, opacity: 0.92 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1.1, ease: DENTIX_EASE }}
                    src={heroImg}
                    alt={section.title || settings.clinic_name}
                    loading="eager"
                    fetchPriority="high"
                    className={`absolute inset-0 w-full h-full object-cover object-center sm:${focalClass}`}
                  />
                </picture>
                {/* Mobile: top + bottom dark scrim; Desktop: left-to-right dark gradient */}
                <div
                  aria-hidden="true"
                  className="sm:hidden absolute inset-0 bg-gradient-to-b from-black/65 via-black/15 to-black/75"
                />
                <div
                  aria-hidden="true"
                  className={`hidden sm:block absolute inset-0 bg-gradient-to-r ${overlayClass}`}
                />

                {/* Top/Left Hero Copy */}
                <div className="relative z-10 w-full px-5 pt-5 pb-45 sm:px-22 sm:pt-16 lg:px-14 lg:pt-18 max-w-[660px] space-y-3 sm:space-y-5">
                  <h1 className="text-[38px] sm:text-[58px] lg:text-[72px] font-semibold tracking-[-0.04em] leading-[1.06] text-white">
                    {(section.title || "Premium Implant Dentistry Clinic")
                      .split(" ")
                      .map((word, wi) => (
                        <motion.span
                          key={`${word}-${wi}`}
                          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.55,
                            delay: wi * 0.055,
                            ease: DENTIX_EASE,
                          }}
                          className="inline-block mr-[0.26em]"
                        >
                          {word}
                        </motion.span>
                      ))}
                  </h1>

                  {section.description && (
                    <motion.p
                      initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.22, ease: DENTIX_EASE }}
                      className="text-[15px] sm:text-[17px] leading-[1.45] text-white/95 max-w-[310px] sm:max-w-[440px]"
                    >
                      {section.description}
                    </motion.p>
                  )}

                  {/* Desktop Primary CTA */}
                  {section.show_primary_cta && (
                    <motion.div
                      initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.18, ease: DENTIX_EASE }}
                      className="hidden sm:block pt-2"
                    >
                      <DentixButton
                        href={section.cta_primary_href || "/book"}
                        variant="olive"
                        size="lg"
                      >
                        {section.cta_primary_label || "Book Online"}
                      </DentixButton>
                    </motion.div>
                  )}
                </div>

                {/* Bottom Area: Mobile = Full-width Book Online + Review Badge; Desktop = Bottom-Left Review Badge */}
                <div className="relative z-10 px-5 pb-6 sm:px-12 sm:pb-10 lg:px-14 lg:pb-11 space-y-4">
                  {section.show_primary_cta && (
                    <div className="sm:hidden">
                      <DentixButton
                        href={section.cta_primary_href || "/book"}
                        variant="olive"
                        size="lg"
                        className="w-full"
                      >
                        {section.cta_primary_label || "Book Online"}
                      </DentixButton>
                    </div>
                  )}

                  {section.show_trust_indicator && (
                    <motion.div
                      initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.26, ease: DENTIX_EASE }}
                    >
                      <GoogleReviewBadge
                        doctors={doctors}
                        rating={rating}
                        reviewCount={reviewCount}
                        showStars={showStars}
                        variant="dark"
                      />
                    </motion.div>
                  )}
                </div>
              </div>
            </section>
          );
        }

        /* 2. SECTION 2: INTRO WHITE CARD + 2-CARD BENTO ROW */
        if (section.section_key === "intro") {
          const stats = section.content_json?.stats || [];
          const highlights = section.content_json?.highlights || [
            "Specialist-led precision",
            "Unhurried consultations",
            "Full transparency",
          ];
          const primaryStat = stats[0] || { value: "20", suffix: "+", label: "Years of experience" };

          return (
            <section key={section.id} className="space-y-3">
              {/* Top White Card (Mobile: Avatars + 20+ beside each other -> Statement -> About Us -> Icon-left Pillars) */}
              <div className="rounded-[24px] bg-white p-6 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
                {/* Left ~25%: Avatars + Years of experience side-by-side on mobile, stacked on desktop */}
                <div className="lg:col-span-3 flex flex-col justify-between gap-6">
                  <div className="flex flex-row lg:flex-col items-center lg:items-start gap-4">
                    {[
                      ...doctors.filter((d) => d.show_on_home !== false && d.image_url),
                      ...doctors.filter((d) => d.show_on_home === false && d.image_url),
                    ].length > 0 && (
                      <div className="flex -space-x-2.5 shrink-0">
                        {[
                          ...doctors.filter((d) => d.show_on_home !== false && d.image_url),
                          ...doctors.filter((d) => d.show_on_home === false && d.image_url),
                        ]
                          .slice(0, 4)
                          .map((d) => (
                            <img
                              key={d.id}
                              src={getOptimizedCloudinaryUrl(d.image_url!, { width: 100 })}
                              alt={d.name}
                              className="w-11 h-11 rounded-full object-cover object-top ring-2 ring-white"
                            />
                          ))}
                      </div>
                    )}
                    <div>
                      <p className="text-2xl lg:text-4xl font-bold tracking-tight text-[#111111]">
                        <AnimatedCounter
                          value={primaryStat.value}
                          suffix={primaryStat.suffix || "+"}
                        />
                      </p>
                      <p className="text-xs lg:text-sm font-medium text-[#52525b] mt-0.5">
                        {primaryStat.label}
                      </p>
                    </div>
                  </div>

                  <div className="hidden lg:block">
                    <DentixButton
                      href={section.cta_primary_href || "/our-clinic"}
                      variant="outline"
                      size="sm"
                    >
                      {section.cta_primary_label || "About Us"}
                    </DentixButton>
                  </div>
                </div>

                {/* Right ~75%: Scroll-Reveal Editorial Statement + Mobile About Us + 3-Column Feature Row */}
                <div className="lg:col-span-9 space-y-6 lg:space-y-10">
                  <ScrollRevealStatement
                    highlightPrefix={section.title || settings.clinic_name}
                    restText={
                      section.description ||
                      "is a restorative dental practice built around implants, prosthetics, and full smile reconstruction for cases that demand specialization and surgical precision."
                    }
                    className="text-2xl sm:text-3xl lg:text-[40px] font-medium tracking-[-0.03em] leading-[1.18] text-[#111111]"
                  />

                  <div className="lg:hidden">
                    <DentixButton
                      href={section.cta_primary_href || "/our-clinic"}
                      variant="outline"
                      size="sm"
                    >
                      {section.cta_primary_label || "About Us"}
                    </DentixButton>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-6 border-t border-[#e5e7eb]">
                    {highlights.slice(0, 3).map((item, i) => (
                      <div key={i} className="flex flex-row sm:flex-col items-start gap-3.5 sm:gap-2.5">
                        <div className="w-11 h-11 rounded-full bg-[#eef4e2] border-4 border-[#f6f9f0] flex items-center justify-center text-[#5b7a12] shrink-0">
                          <CheckCircle2 className="w-4 h-4" />
                        </div>
                        <p className="text-base font-semibold text-[#111111] pt-2 sm:pt-0">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom 2-Card Bento Row (58% Clinic Photo / 42% Solid #5b7a12 Card) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
                <RevealBlock className="lg:col-span-7 relative rounded-[24px] overflow-hidden min-h-[280px] sm:min-h-[320px] flex flex-col justify-end p-7 sm:p-9 bg-[#1f2920]">
                  <img
                    src={
                      section.image_url
                        ? getOptimizedCloudinaryUrl(section.image_url, { width: 1200 })
                        : "/images/demo/clinic-building.jpg"
                    }
                    alt="Visit Our Clinic"
                    className="absolute inset-0 w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
                  <div className="relative z-10 flex items-end justify-between gap-4">
                    <div className="text-white space-y-1">
                      <h3 className="text-2xl font-semibold">Visit Our Clinic</h3>
                      <p className="text-sm text-white/85">
                        {settings.address || settings.clinic_name}
                      </p>
                    </div>
                    <Link
                      href="/contact"
                      aria-label="Clinic location and map"
                      className="w-11 h-11 rounded-full bg-white text-[#111111] flex items-center justify-center shrink-0 hover:bg-[#5b7a12] hover:text-white transition-colors"
                    >
                      <MapPin className="w-5 h-5" />
                    </Link>
                  </div>
                </RevealBlock>

                <RevealBlock
                  delay={0.08}
                  className="lg:col-span-5 rounded-[24px] bg-[#C7EF54] text-[#181C12] p-7 sm:p-9 min-h-[280px] sm:min-h-[320px] flex flex-col justify-between"
                >
                  <div className="flex items-start justify-between">
                    <div className="inline-flex items-center gap-2">
                      <span className="w-10 h-10 rounded-full bg-white/80 text-[#4A5E00] flex items-center justify-center shadow-xs">
                        <Gift className="w-5 h-5" />
                      </span>
                      <span className="px-3.5 py-1.5 rounded-full bg-white/60 text-xs font-semibold">
                        {String(section.content_json?.promo_badge || "First Visit")}
                      </span>
                    </div>
                    <Link
                      href={String(section.content_json?.promo_href || "/book")}
                      aria-label="Book first consultation"
                      className="w-10 h-10 rounded-full bg-white/70 hover:bg-white text-[#181C12] flex items-center justify-center transition-colors"
                    >
                      <ArrowUpRight className="w-5 h-5" />
                    </Link>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl sm:text-3xl font-semibold leading-tight">
                      {String(
                        section.content_json?.promo_title ||
                          "Your first consultation is free of charge"
                      )}
                    </h3>
                    <p className="text-sm text-[#181C12]/80">
                      {String(
                        section.content_json?.promo_description ||
                          "Book a consultation today. We'd love to give you a reason to smile more ;)"
                      )}
                    </p>
                  </div>
                </RevealBlock>
              </div>
            </section>
          );
        }

        /* 3. EXPERT DENTAL TREATMENTS (Sticky Left Header + Sticky-Stacking Horizontal Cards on Right) */
        if (section.section_key === "treatments") {
          return (
            <section
              key={section.id}
              className="rounded-[24px] bg-white p-6 sm:p-10 lg:p-14"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                {/* Sticky Left Column (~30%, Centered on mobile, Left-aligned on desktop) */}
                <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4 sm:space-y-5 flex flex-col items-center text-center lg:items-start lg:text-left">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#111111]">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[#5b7a12] text-[#5b7a12]" />
                      ))}
                    </div>
                    <span>4.8 (68 Reviews)</span>
                  </div>

                  <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-semibold tracking-[-0.03em] leading-[1.08] text-[#111111]">
                    {section.title || "Expert Dental Treatments"}
                  </h2>

                  {section.description && (
                    <p className="text-sm sm:text-base text-[#52525b]">{section.description}</p>
                  )}

                  <div className="hidden lg:block">
                    <DentixButton
                      href={section.cta_primary_href === "/treatments" ? "/services" : section.cta_primary_href || "/services"}
                      variant="olive"
                      size="md"
                    >
                      {section.cta_primary_label || "All Services"}
                    </DentixButton>
                  </div>
                </div>

                {/* Right Column (~70%): Sticky-Stacking Wide Horizontal Cards */}
                <div className="lg:col-span-8 space-y-5">
                  {treatments.length === 0 ? (
                    <div className="rounded-[24px] border border-dashed border-[#e5e7eb] bg-[#f5f5f5] p-12 text-center">
                      <Stethoscope className="w-10 h-10 text-[#5b7a12]/60 mx-auto mb-3" />
                      <p className="font-semibold text-[#111111]">No treatments added yet</p>
                      <p className="text-sm text-[#52525b] mt-1">
                        Add dental treatments from Admin → Treatments to display them here.
                      </p>
                    </div>
                  ) : (
                    treatments.slice(0, 6).map((t, idx) => (
                      <motion.div
                        key={t.id}
                        initial={prefersReduced ? false : { opacity: 0, y: 22 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.5, delay: idx * 0.05, ease: DENTIX_EASE }}
                        style={{ top: `${96 + idx * 12}px` }}
                        className="sticky"
                      >
                        <Link
                          href={`/services/${t.slug}`}
                          className="group rounded-[20px] sm:rounded-[24px] bg-white border border-[#e5e7eb] shadow-[0_8px_28px_rgba(0,0,0,0.04)] p-3.5 sm:p-5 flex flex-row items-center gap-4 sm:gap-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(0,0,0,0.07)]"
                        >
                          <div className="w-24 h-24 sm:w-52 sm:h-40 rounded-[14px] sm:rounded-[18px] p-1.5 sm:p-2 shrink-0 flex items-center justify-center">
                            {t.image_url ? (
                              <img
                                src={getOptimizedCloudinaryUrl(t.image_url, { width: 700 })}
                                alt={t.name}
                                className="w-full h-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                                loading="lazy"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center bg-[#eef4e2]">
                                <Sparkles className="w-6 h-6 sm:w-8 sm:h-8 text-[#5b7a12]" />
                              </div>
                            )}
                          </div>

                          <div className="flex-1 min-w-0 space-y-1.5 sm:space-y-2 pr-1 sm:pr-2">
                            <div className="flex items-start justify-between gap-2 sm:gap-3">
                              <h3 className="text-base sm:text-2xl font-semibold text-[#181C12] group-hover:text-[#4A5E00] transition-colors truncate">
                                {t.name}
                              </h3>
                              <span
                                aria-hidden="true"
                                className="relative w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-[#e5e7eb] flex items-center justify-center text-[#181C12] group-hover:bg-[#C7EF54] group-hover:border-[#B3DC3E] transition-colors duration-300 overflow-hidden shrink-0"
                              >
                                <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-5 group-hover:-translate-y-5" />
                                <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 absolute -translate-x-5 translate-y-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0" />
                              </span>
                            </div>
                            <p className="text-xs sm:text-[15px] text-[#52525b] leading-relaxed line-clamp-2">
                              {t.short_description}
                            </p>
                          </div>
                        </Link>
                      </motion.div>
                    ))
                  )}

                  <div className="lg:hidden pt-2 flex justify-center">
                    <DentixButton
                      href={section.cta_primary_href === "/treatments" ? "/services" : section.cta_primary_href || "/services"}
                      variant="olive"
                      size="md"
                      className="w-full"
                    >
                      {section.cta_primary_label || "All Services"}
                    </DentixButton>
                  </div>
                </div>
              </div>
            </section>
          );
        }

        /* 4. FEATURED OLIVE TESTIMONIAL (Value cards moved below Our Team) */
        if (section.section_key === "benefits") {
          const featuredTestimonial =
            testimonials.find((t) => t.is_featured) || testimonials[0];

          return (
            <section key={section.id}>
              {/* Featured #C7EF54 Testimonial Card */}
              <div className="rounded-[24px] bg-[#C7EF54] text-[#181C12] p-6 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-5 relative">
                  <div className="rounded-[20px] overflow-hidden aspect-[4/4.2] bg-white/40">
                    {featuredTestimonial?.patient_photo_url ? (
                      <img
                        src={getOptimizedCloudinaryUrl(featuredTestimonial.patient_photo_url, {
                          width: 900,
                        })}
                        alt={featuredTestimonial.patient_name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <img
                        src={
                          section.image_url
                            ? getOptimizedCloudinaryUrl(section.image_url, { width: 900 })
                            : "/images/demo/testimonial-sara.jpg"
                        }
                        alt={settings.clinic_name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    )}
                  </div>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-white/25 backdrop-blur-xl border border-white/35 text-white shadow-[0_8px_24px_rgba(0,0,0,0.16)] text-xs font-semibold whitespace-nowrap">
                    {section.eyebrow || "Top Multi-Speciality Dental Clinic"}
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-6">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#181C12] text-[#181C12]" />
                    ))}
                  </div>
                  <blockquote className="text-2xl sm:text-3xl lg:text-4xl font-medium leading-snug tracking-tight">
                    {featuredTestimonial
                      ? `“${featuredTestimonial.review_content}”`
                      : `“${section.description}”`}
                  </blockquote>
                  {featuredTestimonial && (
                    <p className="text-sm font-semibold text-[#181C12]/80">
                      – {featuredTestimonial.patient_name}
                      {featuredTestimonial.treatment_name
                        ? ` · ${featuredTestimonial.treatment_name}`
                        : ""}
                    </p>
                  )}
                </div>
              </div>
            </section>
          );
        }

        /* 5. MEET OUR DENTAL EXPERTS (Max 3 doctors ticked show_on_home) + 3 VALUE CARDS BELOW */
        if (section.section_key === "doctors") {
          const homeDoctors = doctors.filter((d) => d.show_on_home !== false).slice(0, 3);
          const benefitsSection = visibleSections.find((s) => s.section_key === "benefits");
          const valueFeatures = benefitsSection?.content_json?.features || [
            {
              title: "Clear Plans, Clear Costs",
              description: "Transparent treatment options and timelines before we begin.",
            },
            {
              title: "Gentle, Anxiety-Free Care",
              description: "Calm, unhurried appointments built around your comfort.",
            },
            {
              title: "Premium Safe Materials",
              description: "Biocompatible implants, ceramics, and digital diagnostics.",
            },
          ];

          return (
            <div key={section.id} className="space-y-3">
              <section className="rounded-[24px] bg-white p-6 sm:p-8 lg:p-10 space-y-6">
                <RevealBlock className="text-center max-w-2xl mx-auto space-y-2">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#f5f5f5] text-xs font-semibold text-[#111111]">
                    <span className="w-2 h-2 rounded-full bg-[#C7EF54]" />
                    <span>{section.eyebrow || "Our Team"}</span>
                  </span>
                  <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.03em] text-[#111111]">
                    {section.title || "Meet Our Dental Experts"}
                  </h2>
                </RevealBlock>

                {homeDoctors.length === 0 ? (
                  <div className="rounded-[24px] border border-dashed border-[#e5e7eb] bg-[#f5f5f5] p-12 text-center">
                    <p className="font-semibold text-[#111111]">No specialists selected for homepage</p>
                    <p className="text-sm text-[#52525b] mt-1">
                      Add doctors and tick &quot;Show on Homepage&quot; in Admin → Doctors.
                    </p>
                  </div>
                ) : (
                  <>
                    {/* Mobile Horizontal Swipeable Doctor Carousel (Arrows centered on portrait image) */}
                    <MobileCarousel arrowTopClass="top-[38%]">
                      {homeDoctors.map((doc) => {
                        const docWaMsg = renderWhatsAppTemplate(
                          `Hello {{clinic_name}}, I would like to book an appointment with {{doctor_name}}.`,
                          { clinic_name: settings.clinic_name, doctor_name: doc.name }
                        );
                        const docWaUrl =
                          doc.whatsapp_enabled && whatsapp.is_enabled && waTargetPhone
                            ? buildWhatsAppClickToChatUrl(waTargetPhone, docWaMsg)
                            : null;

                        return (
                          <div key={doc.id} className="group flex flex-col justify-between h-full gap-4">
                            <Link href={`/dentists/${doc.slug}`} className="flex-1 flex flex-col gap-4">
                              <div className="rounded-[20px] overflow-hidden aspect-[3/4] bg-[#f5f5f5]">
                                {doc.image_url ? (
                                  <img
                                    src={getOptimizedCloudinaryUrl(doc.image_url, { width: 800 })}
                                    alt={doc.name}
                                    className="w-full h-full object-cover object-top"
                                    loading="lazy"
                                  />
                                ) : (
                                  <div className="w-full h-full flex items-center justify-center text-sm text-[#52525b]">
                                    No portrait uploaded
                                  </div>
                                )}
                              </div>
                              <div className="flex items-start justify-between gap-3 px-1">
                                <div>
                                  <h3 className="text-lg font-semibold text-[#111111]">{doc.name}</h3>
                                  <p className="text-xs text-[#52525b]">
                                    {doc.specialization} · {doc.qualification}
                                  </p>
                                </div>
                                <span
                                  aria-hidden="true"
                                  className="w-10 h-10 rounded-full border border-[#e5e7eb] flex items-center justify-center text-[#111111] shrink-0"
                                >
                                  <ArrowUpRight className="w-4 h-4" />
                                </span>
                              </div>
                            </Link>
                            {docWaUrl && (
                              <a
                                href={docWaUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5b7a12] hover:underline px-1"
                              >
                                <MessageCircle className="w-3.5 h-3.5" />
                                <span>WhatsApp Appointment</span>
                              </a>
                            )}
                          </div>
                        );
                      })}
                    </MobileCarousel>

                    {/* Desktop 3-Column Doctor Grid */}
                    <StaggerContainer className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-[1120px] mx-auto">
                      {homeDoctors.map((doc) => {
                        const docWaMsg = renderWhatsAppTemplate(
                          `Hello {{clinic_name}}, I would like to book an appointment with {{doctor_name}}.`,
                          { clinic_name: settings.clinic_name, doctor_name: doc.name }
                        );
                        const docWaUrl =
                          doc.whatsapp_enabled && whatsapp.is_enabled && waTargetPhone
                            ? buildWhatsAppClickToChatUrl(waTargetPhone, docWaMsg)
                            : null;

                        return (
                          <StaggerCard key={doc.id} className="group flex flex-col justify-between h-full gap-4">
                            <Link href={`/dentists/${doc.slug}`} className="flex-1 flex flex-col gap-4">
                              <div className="rounded-[20px] overflow-hidden aspect-[3/4] bg-[#f5f5f5]">
                                {doc.image_url ? (
                                  <img
                                    src={getOptimizedCloudinaryUrl(doc.image_url, { width: 800 })}
                                    alt={doc.name}
                                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                                    loading="lazy"
                                  />
                                ) : (
                                  <div className="w-full h-full flex items-center justify-center text-sm text-[#52525b]">
                                    No portrait uploaded
                                  </div>
                                )}
                              </div>

                              <div className="flex items-start justify-between gap-3 px-1">
                                <div>
                                  <h3 className="text-lg font-semibold text-[#111111]">{doc.name}</h3>
                                  <p className="text-xs sm:text-sm text-[#52525b]">
                                    {doc.specialization} · {doc.qualification}
                                  </p>
                                </div>
                                <span
                                  aria-hidden="true"
                                  className="w-10 h-10 rounded-full border border-[#e5e7eb] flex items-center justify-center text-[#111111] group-hover:bg-[#C7EF54] group-hover:border-[#C7EF54] transition-colors shrink-0"
                                >
                                  <ArrowUpRight className="w-4 h-4" />
                                </span>
                              </div>
                            </Link>

                            {docWaUrl && (
                              <a
                                href={docWaUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5b7a12] hover:underline px-1"
                              >
                                <MessageCircle className="w-3.5 h-3.5" />
                                <span>WhatsApp Appointment</span>
                              </a>
                            )}
                          </StaggerCard>
                        );
                      })}
                    </StaggerContainer>
                  </>
                )}

                <div className="pt-4 text-center">
                  <DentixButton href="/dentists" variant="olive" size="md">
                    {section.cta_primary_label || "Our Specialists"}
                  </DentixButton>
                </div>
              </section>

              {/* 3-Column White Value Cards below Our Team (Mobile: Icon + Title row at top, Description below) */}
              <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {valueFeatures.slice(0, 3).map((feat, idx) => (
                  <StaggerCard
                    key={idx}
                    className="rounded-[24px] bg-white p-6 sm:p-8 space-y-3 md:space-y-4 border border-[#e5e7eb]/60"
                  >
                    <div className="flex items-center gap-3 md:flex-col md:items-start md:gap-4">
                      <div className="w-10 h-10 rounded-full bg-[#eef4e2] border-4 border-[#f6f9f0] text-[#5b7a12] flex items-center justify-center shrink-0">
                        <Award className="w-4 h-4" />
                      </div>
                      <h3 className="text-lg sm:text-xl font-semibold text-[#111111]">
                        {feat.title}
                      </h3>
                    </div>
                    <p className="text-sm text-[#52525b] leading-relaxed">{feat.description}</p>
                  </StaggerCard>
                ))}
              </StaggerContainer>
            </div>
          );
        }

        /* 6. CASE STUDIES / SMILE GALLERY (Before & After Sliders) */
        if (section.section_key === "gallery") {
          return (
            <section
              key={section.id}
              className="rounded-[24px] bg-white p-6 sm:p-10 lg:p-14 space-y-10"
            >
              <RevealBlock className="text-center max-w-2xl mx-auto space-y-3">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f5f5f5] text-xs font-semibold text-[#111111]">
                  <span className="w-2 h-2 rounded-full bg-[#5b7a12]" />
                  <span>{section.eyebrow || "Case Studies"}</span>
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-semibold tracking-[-0.03em] text-[#111111]">
                  {section.title || "Your Smile is Worth a 1000 Words"}
                </h2>
              </RevealBlock>

              {gallery.length === 0 ? (
                <div className="rounded-[24px] border border-dashed border-[#e5e7eb] bg-[#f5f5f5] p-12 text-center">
                  <ImageIcon className="w-10 h-10 text-[#5b7a12]/60 mx-auto mb-3" />
                  <p className="font-semibold text-[#111111]">Gallery is ready for your media</p>
                  <p className="text-sm text-[#52525b] mt-1">
                    Upload clinic photos, videos, or before-and-after pairs in Admin → Gallery & Media.
                  </p>
                </div>
              ) : (
                <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {gallery.slice(0, 3).map((item) => (
                    <StaggerCard key={item.id} className="space-y-4">
                      {item.media_type === "before_after" &&
                      item.before_image_url &&
                      item.after_image_url ? (
                        <BeforeAfterSlider
                          beforeUrl={getOptimizedCloudinaryUrl(item.before_image_url, {
                            width: 900,
                          })}
                          afterUrl={getOptimizedCloudinaryUrl(item.after_image_url, {
                            width: 900,
                          })}
                          title={item.title}
                        />
                      ) : item.media_type === "video" && item.media_url ? (
                        <div className="aspect-[4/3] rounded-[20px] overflow-hidden bg-[#f5f5f5]">
                          <video
                            src={item.media_url}
                            controls
                            preload="metadata"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ) : (
                        <div className="aspect-[4/3] rounded-[20px] overflow-hidden bg-[#f5f5f5]">
                          {item.media_url && (
                            <img
                              src={getOptimizedCloudinaryUrl(item.media_url, { width: 900 })}
                              alt={item.title}
                              className="w-full h-full object-cover"
                              loading="lazy"
                            />
                          )}
                        </div>
                      )}
                      <div className="border-l-2 border-[#5b7a12] pl-3">
                        <h3 className="font-semibold text-sm text-[#111111]">{item.title}</h3>
                        <p className="text-xs text-[#52525b]">{item.category}</p>
                      </div>
                    </StaggerCard>
                  ))}
                </StaggerContainer>
              )}
            </section>
          );
        }

        /* 7. PATIENT REVIEWS */
        if (section.section_key === "testimonials") {
          if (testimonials.length === 0) return null;
          return (
            <section
              key={section.id}
              className="rounded-[24px] bg-white p-6 sm:p-10 lg:p-14 space-y-8"
            >
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#111111]">
                {section.title || "Trusted by Our Patients"}
              </h2>

              {/* Mobile Horizontal Swipeable Testimonials */}
              <MobileCarousel>
                {testimonials.map((t) => (
                  <div
                    key={t.id}
                    className="rounded-[20px] bg-[#f5f5f5] p-6 flex flex-col justify-between gap-4 h-full"
                  >
                    <p className="text-sm text-[#111111] leading-relaxed">“{t.review_content}”</p>
                    <div className="text-xs font-semibold text-[#52525b]">
                      {t.patient_name}
                      {t.treatment_name ? ` · ${t.treatment_name}` : ""}
                    </div>
                  </div>
                ))}
              </MobileCarousel>

              {/* Desktop 3-Column Testimonials */}
              <div className="hidden md:grid md:grid-cols-3 gap-5">
                {testimonials.map((t) => (
                  <div
                    key={t.id}
                    className="rounded-[20px] bg-[#f5f5f5] p-6 flex flex-col justify-between gap-4"
                  >
                    <p className="text-sm text-[#111111] leading-relaxed">“{t.review_content}”</p>
                    <div className="text-xs font-semibold text-[#52525b]">
                      {t.patient_name}
                      {t.treatment_name ? ` · ${t.treatment_name}` : ""}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        }

        /* 8. FINAL CTA (Compact Rectangular 2-Card Asymmetric Split: 30% Photo + 70% #C7EF54 Card) */
        if (section.section_key === "cta") {
          return (
            <section key={section.id} className="grid grid-cols-1 lg:grid-cols-12 gap-3">
              <div className="lg:col-span-4 rounded-[24px] overflow-hidden h-[220px] lg:h-[250px] bg-white">
                <img
                  src={
                    section.image_url
                      ? getOptimizedCloudinaryUrl(section.image_url, { width: 900 })
                      : "/images/demo/cta-inspection.jpg"
                  }
                  alt={settings.clinic_name}
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                />
              </div>

              <div className="lg:col-span-8 rounded-[24px] bg-[#C7EF54] text-[#181C12] p-8 sm:p-9 lg:p-10 min-h-[260px] lg:h-[250px] flex flex-col justify-between items-center text-center lg:items-stretch lg:text-left gap-6">
                {/* Mobile: Review badge at top center */}
                <div className="lg:hidden">
                  <GoogleReviewBadge
                    doctors={doctors}
                    rating="4.8"
                    reviewCount="168 Reviews on Google"
                    variant="light"
                  />
                </div>

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.03em] leading-tight max-w-xl">
                  {section.title || "We'll give you a reason to smile more. Sign up today."}
                </h2>

                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 w-full items-center">
                  <div className="hidden lg:block">
                    <GoogleReviewBadge
                      doctors={doctors}
                      rating="4.8"
                      reviewCount="168 Reviews on Google"
                      variant="light"
                    />
                  </div>

                  <DentixButton
                    href={section.cta_primary_href || "/book"}
                    variant="white"
                    size="md"
                  >
                    {section.cta_primary_label || "Book Online"}
                  </DentixButton>
                </div>
              </div>
            </section>
          );
        }

        return null;
      })}
    </div>
  );
}
