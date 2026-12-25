import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getPublicSiteData } from "@/lib/queries";
import { PublicShell } from "@/components/layout/PublicShell";
import { BottomCtaBanner } from "@/components/layout/BottomCtaBanner";
import {
  BeforeAfterSlider,
  DentixButton,
  RevealBlock,
  StaggerCard,
  StaggerContainer,
} from "@/components/ui/MotionPrimitives";
import { getOptimizedCloudinaryUrl } from "@/lib/cloudinary-url";
import { ArrowUpRight, Sparkles, Star, Stethoscope } from "lucide-react";

export const metadata: Metadata = {
  title: "Dental Services in Wandoor",
  description:
    "Explore specialized dental treatments at MT Multi-Speciality Dental Clinic in Wandoor, Malappuram, Kerala.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Dental Services in Wandoor",
    description:
      "Explore specialized dental treatments at MT Multi-Speciality Dental Clinic in Wandoor, Malappuram, Kerala.",
    url: "/services",
  },
};

async function ServicesContent() {
  const { settings, navigation, sections, doctors, treatments, gallery, whatsapp } =
    await getPublicSiteData();

  const caseStudies = gallery.filter((g) => g.media_type === "before_after");
  const ctaSection = sections.find((s) => s.section_key === "cta");

  return (
    <PublicShell
      settings={settings}
      navigation={navigation}
      treatments={treatments}
      doctors={doctors}
      whatsapp={whatsapp}
    >
      <div className="flex flex-col w-full px-2 gap-2.5 pb-3 pt-2 bg-[#f5f5f5]">
        {/* Single White Card: Centered Header + 2-Column Service Cards + Bottom Book Online */}
        <section className="rounded-[24px] bg-white p-5 sm:p-10 lg:p-14 space-y-6 sm:space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3 pt-2">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f5f5f5] text-xs font-semibold text-[#181C12]">
              <span className="w-2 h-2 rounded-full bg-[#4A5E00]" />
              <span>Our Services</span>
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-semibold tracking-[-0.03em] leading-[1.08] text-[#181C12]">
              Premium Dental Treatment
            </h1>
            <p className="text-sm sm:text-base text-[#52525b]">
              Comprehensive multi-speciality dental care in Wandoor, Malappuram, backed by 8+ years of healthcare experience.
            </p>
          </div>

          {treatments.length === 0 ? (
            <div className="rounded-[24px] bg-[#f5f5f5] border border-dashed border-[#e5e7eb] p-14 text-center">
              <Stethoscope className="w-10 h-10 text-[#4A5E00]/60 mx-auto mb-3" />
              <p className="font-semibold text-[#181C12]">No services added yet</p>
              <p className="text-sm text-[#52525b] mt-1">
                Add services from Admin → Services to list them here.
              </p>
            </div>
          ) : (
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              {treatments.map((t) => {
                const cardImg = t.banner_image_url || t.image_url;
                return (
                  <StaggerCard
                    key={t.id}
                    className="group relative rounded-[20px] sm:rounded-[24px] overflow-hidden aspect-[858/622] flex flex-col justify-between p-5 sm:p-8 bg-[#1e261f]"
                  >
                    <Link href={`/services/${t.slug}`} className="absolute inset-0 z-0">
                      {cardImg ? (
                        <img
                          src={getOptimizedCloudinaryUrl(cardImg, { width: 1200 })}
                          alt={t.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#2a362c] to-[#1a221b]">
                          <Sparkles className="w-10 h-10 text-white/30" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
                    </Link>

                    <div className="relative z-10 flex justify-end">
                      <Link
                        href={`/services/${t.slug}`}
                        aria-label={t.name}
                        className="w-11 h-11 rounded-full border border-white/55 bg-white/15 backdrop-blur-md text-white flex items-center justify-center group-hover:bg-[#C7EF54] group-hover:text-[#181C12] group-hover:border-[#C7EF54] transition-colors"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>

                    <div className="relative z-10 space-y-1.5 text-white pointer-events-none">
                      <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">{t.name}</h2>
                      <p className="text-xs sm:text-sm text-white/85 max-w-md line-clamp-2">
                        {t.short_description}
                      </p>
                    </div>
                  </StaggerCard>
                );
              })}
            </StaggerContainer>
          )}

          <div className="pt-0 sm:pt-2 flex justify-center">
            <DentixButton href="/book" variant="olive" size="lg">
              Book Online
            </DentixButton>
          </div>
        </section>

        {/* Case Studies Section (Matching Dentix /services) */}
        {caseStudies.length > 0 && (
          <section className="rounded-[24px] bg-white p-6 sm:p-10 lg:p-14 space-y-10">
            <RevealBlock className="text-center max-w-2xl mx-auto space-y-3">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f5f5f5] text-xs font-semibold text-[#181C12]">
                <span className="w-2 h-2 rounded-full bg-[#C7EF54]" />
                <span>Case Studies</span>
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-semibold tracking-[-0.03em] text-[#181C12]">
                Your Smile is Worth a 1000 Words
              </h2>
            </RevealBlock>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {caseStudies.slice(0, 3).map((item) => (
                <StaggerCard key={item.id} className="space-y-4">
                  {item.before_image_url && item.after_image_url && (
                    <BeforeAfterSlider
                      beforeUrl={getOptimizedCloudinaryUrl(item.before_image_url, { width: 900 })}
                      afterUrl={getOptimizedCloudinaryUrl(item.after_image_url, { width: 900 })}
                      title={item.title}
                    />
                  )}
                  {item.description && (
                    <p className="text-sm text-[#52525b] leading-relaxed">“{item.description}”</p>
                  )}
                  <div className="border-l-2 border-[#C7EF54] pl-3">
                    <h3 className="font-semibold text-sm text-[#181C12]">{item.title}</h3>
                    <p className="text-xs text-[#52525b]">{item.category}</p>
                  </div>
                </StaggerCard>
              ))}
            </StaggerContainer>
          </section>
        )}

        {/* Compact Rectangular Final CTA */}
        <BottomCtaBanner
          ctaSection={ctaSection}
          heroSection={sections.find((s) => s.section_key === "hero")}
          settings={settings}
        />
      </div>
    </PublicShell>
  );
}

export default function ServicesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f5f5f5]" />}>
      <ServicesContent />
    </Suspense>
  );
}
