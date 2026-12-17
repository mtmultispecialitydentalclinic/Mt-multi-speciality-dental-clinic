import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublicSiteData } from "@/lib/queries";
import { PublicShell } from "@/components/layout/PublicShell";
import { DentixButton, RevealBlock } from "@/components/ui/MotionPrimitives";
import { getOptimizedCloudinaryUrl } from "@/lib/cloudinary-url";
import { ArrowLeft, Clock, Sparkles } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { treatments } = await getPublicSiteData();
  const treatment = treatments.find((t) => t.slug === slug);
  if (!treatment) return { title: "Treatment Not Found" };
  return {
    title: treatment.name,
    description: treatment.short_description,
  };
}

async function TreatmentDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { settings, navigation, doctors, treatments, whatsapp } = await getPublicSiteData();
  const treatment = treatments.find((t) => t.slug === slug);

  if (!treatment) {
    notFound();
  }

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    name: treatment.name,
    description: treatment.detailed_description || treatment.short_description,
  };

  return (
    <PublicShell
      settings={settings}
      navigation={navigation}
      treatments={treatments}
      doctors={doctors}
      whatsapp={whatsapp}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Link
            href="/treatments"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#5C6570] hover:text-[#1F2428]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Treatments</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <RevealBlock className="lg:col-span-6 space-y-5">
              <span className="inline-flex px-3.5 py-1.5 rounded-full bg-[#F3FCE3] text-[#5A8F00] text-xs font-semibold">
                Dental Speciality
              </span>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#1F2428]">
                {treatment.name}
              </h1>
              <p className="text-base sm:text-lg text-[#5C6570] leading-relaxed">
                {treatment.short_description}
              </p>
              {treatment.duration_text && (
                <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#1F2428] bg-[#F5F6F7] px-4 py-2 rounded-full">
                  <Clock className="w-4 h-4 text-[#5A8F00]" />
                  <span>Typical Duration: {treatment.duration_text}</span>
                </p>
              )}
              <div className="pt-2">
                <DentixButton href={`/book?treatment=${treatment.id}`} variant="olive" size="lg">
                  Book {treatment.name}
                </DentixButton>
              </div>
            </RevealBlock>

            <RevealBlock delay={0.1} className="lg:col-span-6">
              <div className="rounded-[32px] overflow-hidden aspect-[4/3] bg-[#F5F6F7] border border-[#E5E8EC]">
                {treatment.image_url ? (
                  <img
                    src={getOptimizedCloudinaryUrl(treatment.image_url, { width: 1200 })}
                    alt={treatment.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Sparkles className="w-10 h-10 text-[#5A8F00]/60" />
                  </div>
                )}
              </div>
            </RevealBlock>
          </div>

          {treatment.detailed_description && (
            <div className="rounded-3xl bg-[#F5F6F7] border border-[#E5E8EC] p-8 sm:p-10 space-y-4">
              <h2 className="text-2xl font-bold text-[#1F2428]">Treatment Overview</h2>
              <div className="text-[#5C6570] leading-relaxed whitespace-pre-line text-base">
                {treatment.detailed_description}
              </div>
            </div>
          )}
        </div>
      </section>
    </PublicShell>
  );
}

export default function TreatmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <TreatmentDetailContent params={params} />
    </Suspense>
  );
}
