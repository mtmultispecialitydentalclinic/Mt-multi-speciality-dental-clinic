import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getPublicSiteData } from "@/lib/queries";
import { PublicShell } from "@/components/layout/PublicShell";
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
  title: "Services",
  description: "Explore specialized dental treatments at MT Multi Speciality Dental Clinic.",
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
      <div className="flex flex-col w-full px-3 gap-3 pb-3 pt-2 bg-[#f5f5f5]">
        {/* Header Card */}
        <section className="rounded-[24px] bg-white p-8 sm:p-12 lg:p-16 space-y-6">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f5f5f5] text-xs font-semibold text-[#181C12]">
            <span className="w-2 h-2 rounded-full bg-[#C7EF54]" />
            <span>Our Services</span>
          </span>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-semibold tracking-[-0.03em] text-[#181C12]">
              Premium Dental Treatment
            </h1>
            <DentixButton href="/book" variant="olive" size="lg">
              Book Online
            </DentixButton>
          </div>
        </section>

        {/* 2-Column Big Service Cards */}
        {treatments.length === 0 ? (
          <div className="rounded-[24px] bg-white border border-dashed border-[#e5e7eb] p-14 text-center">
            <Stethoscope className="w-10 h-10 text-[#4A5E00]/60 mx-auto mb-3" />
            <p className="font-semibold text-[#181C12]">No services added yet</p>
            <p className="text-sm text-[#52525b] mt-1">
              Add services from Admin → Services to list them here.
            </p>
          </div>
        ) : (
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {treatments.map((t) => {
              const cardImg = t.banner_image_url || t.image_url;
              return (
                <StaggerCard
                  key={t.id}
                  className="group relative rounded-[24px] overflow-hidden min-h-[380px] sm:min-h-[430px] flex flex-col justify-between p-7 sm:p-9 bg-[#1e261f]"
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
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  </Link>

                  <div className="relative z-10 flex justify-end">
                    <Link
                      href={`/services/${t.slug}`}
                      aria-label={t.name}
                      className="w-10 h-10 rounded-full bg-white text-[#181C12] flex items-center justify-center group-hover:bg-[#C7EF54] transition-colors"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>

                  <div className="relative z-10 space-y-2 text-white pointer-events-none">
                    <h2 className="text-2xl sm:text-3xl font-semibold">{t.name}</h2>
                    <p className="text-sm text-white/85 max-w-md">{t.short_description}</p>
                  </div>
                </StaggerCard>
              );
            })}
          </StaggerContainer>
        )}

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
            />
          </div>
          <div className="lg:col-span-8 rounded-[24px] bg-[#C7EF54] text-[#181C12] p-7 sm:p-9 lg:p-10 min-h-[220px] lg:h-[250px] flex flex-col justify-between gap-6">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight max-w-xl">
              {ctaSection?.title || "We'll give you a reason to smile more. Sign up today."}
            </h2>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold">
                <span>4.8</span>
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#181C12] text-[#181C12]" />
                  ))}
                </div>
                <span>168 Reviews on Google</span>
              </div>
              <DentixButton href="/book" variant="white" size="md">
                Book Online
              </DentixButton>
            </div>
          </div>
        </section>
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
