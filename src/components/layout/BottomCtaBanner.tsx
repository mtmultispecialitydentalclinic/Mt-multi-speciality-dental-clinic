"use client";

import React from "react";
import { DentixButton, GoogleReviewBadge } from "@/components/ui/MotionPrimitives";
import { getOptimizedCloudinaryUrl } from "@/lib/cloudinary-url";
import type { HomepageSection, Testimonial, WebsiteSettings } from "@/types/database";

interface BottomCtaBannerProps {
  ctaSection?: HomepageSection | null;
  heroSection?: HomepageSection | null;
  settings: WebsiteSettings;
  testimonials?: Testimonial[];
  ctaHref?: string;
  ctaLabel?: string;
}

export function BottomCtaBanner({
  ctaSection,
  heroSection,
  settings,
  testimonials = [],
  ctaHref,
  ctaLabel,
}: BottomCtaBannerProps) {
  const heroJson = (heroSection?.content_json || {}) as {
    review_rating?: string;
    review_count?: string;
    show_stars?: boolean;
  };
  const rating = heroJson.review_rating || "5.0";
  const reviewCount = heroJson.review_count || heroSection?.trust_text || "Reviews on Google";
  const showStars = heroJson.show_stars !== false;

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-3">
      <div className="lg:col-span-4 rounded-[24px] overflow-hidden h-[220px] lg:h-[250px] bg-white">
        <img
          src={
            ctaSection?.image_url
              ? getOptimizedCloudinaryUrl(ctaSection.image_url, { width: 900 })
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
            testimonials={testimonials}
            rating={rating}
            reviewCount={reviewCount}
            showStars={showStars}
            variant="light"
          />
        </div>

        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.03em] leading-tight max-w-xl">
          {ctaSection?.title || "We'll give you a reason to smile more. Sign up today."}
        </h2>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 w-full items-center">
          <div className="hidden lg:block">
            <GoogleReviewBadge
              testimonials={testimonials}
              rating={rating}
              reviewCount={reviewCount}
              showStars={showStars}
              variant="light"
            />
          </div>

          <DentixButton
            href={ctaHref || ctaSection?.cta_primary_href || "/book"}
            variant="white"
            size="md"
          >
            {ctaLabel || ctaSection?.cta_primary_label || "Book Online"}
          </DentixButton>
        </div>
      </div>
    </section>
  );
}
