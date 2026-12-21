import React, { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublicSiteData } from "@/lib/queries";
import { PublicShell } from "@/components/layout/PublicShell";
import { DentixButton } from "@/components/ui/MotionPrimitives";
import { ServiceDetailBody } from "@/components/services/ServiceDetailInteractive";
import { getOptimizedCloudinaryUrl } from "@/lib/cloudinary-url";
import { Clock, DollarSign, HeartPulse, ShieldCheck, Sparkles, Star } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { treatments } = await getPublicSiteData();
  const treatment = treatments.find((t) => t.slug === slug);
  if (!treatment) return { title: "Service Not Found" };
  return {
    title: treatment.name,
    description: treatment.short_description,
  };
}

async function ServiceDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { settings, navigation, sections, doctors, treatments, testimonials, whatsapp } =
    await getPublicSiteData();
  const treatment = treatments.find((t) => t.slug === slug);

  if (!treatment) {
    notFound();
  }

  const heroImage = treatment.banner_image_url || treatment.image_url;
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
        {/* 1. Dentix 50/50 Split Hero (858:622 Landscape Ratio) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch">
          <div className="lg:col-span-6 rounded-[24px] overflow-hidden aspect-[858/622] bg-white">
            {heroImage ? (
              <img
                src={getOptimizedCloudinaryUrl(heroImage, { width: 1200 })}
                alt={treatment.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-[#F4FBE3]">
                <Sparkles className="w-12 h-12 text-[#4A5E00]/50" />
              </div>
            )}
          </div>

          <div className="lg:col-span-6 rounded-[24px] bg-white p-7 sm:p-10 lg:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-semibold tracking-[-0.03em] text-[#181C12]">
                {treatment.name}
              </h1>
              <p className="text-sm sm:text-base text-[#52525b] leading-relaxed">
                {treatment.short_description}
              </p>
            </div>

            {/* 2x2 Metadata Grid with Pale-Lime Circular Icons */}
            <div className="grid grid-cols-2 gap-5">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-[#F4FBE3] text-[#4A5E00] flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-[#181C12]">Treatment time</p>
                  <p className="text-xs text-[#52525b]">
                    {treatment.duration_text || "On consultation"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-[#F4FBE3] text-[#4A5E00] flex items-center justify-center shrink-0">
                  <DollarSign className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-[#181C12]">Price range</p>
                  <p className="text-xs text-[#52525b]">
                    {treatment.price_range || "On consultation"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-[#F4FBE3] text-[#4A5E00] flex items-center justify-center shrink-0">
                  <HeartPulse className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-[#181C12]">Recovery time</p>
                  <p className="text-xs text-[#52525b]">
                    {treatment.recovery_time || "Minimal"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-[#F4FBE3] text-[#4A5E00] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-[#181C12]">Insurance</p>
                  <p className="text-xs text-[#52525b]">
                    {treatment.insurance_info || "Ask at clinic"}
                  </p>
                </div>
              </div>
            </div>

            <div>
              <DentixButton href={`/book?treatment=${treatment.id}#booking-form`} variant="olive" size="md">
                Book Online
              </DentixButton>
            </div>
          </div>
        </section>

        {/* 2. Sticky Sidebar + Structured Content Sections */}
        <ServiceDetailBody treatment={treatment} />

        {/* 3. Testimonials Card */}
        {testimonials.length > 0 && (
          <section className="rounded-[24px] bg-white p-6 sm:p-10 lg:p-14 space-y-8">
            <div className="text-center space-y-2.5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f5f5f5] text-xs font-semibold text-[#181C12]">
                <span className="w-2 h-2 rounded-full bg-[#C7EF54]" />
                <span>Testimonials</span>
              </span>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#181C12]">
                What Our Patients Say
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {testimonials.slice(0, 3).map((t) => (
                <div
                  key={t.id}
                  className="rounded-2xl bg-[#f5f5f5] p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <div className="flex gap-1">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#4A5E00] text-[#4A5E00]" />
                      ))}
                    </div>
                    <p className="text-sm text-[#181C12] leading-relaxed">“{t.review_content}”</p>
                  </div>
                  <div className="pt-3 border-t border-dashed border-[#d4d4d8]">
                    <p className="text-xs font-bold text-[#181C12]">{t.patient_name}</p>
                    {t.treatment_name && (
                      <p className="text-[11px] text-[#52525b]">{t.treatment_name}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 4. Compact Rectangular Final CTA */}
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
              <DentixButton href={`/book?treatment=${treatment.id}#booking-form`} variant="white" size="md">
                Book Online
              </DentixButton>
            </div>
          </div>
        </section>
      </div>
    </PublicShell>
  );
}

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f5f5f5]" />}>
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}
