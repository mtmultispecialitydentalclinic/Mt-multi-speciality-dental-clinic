import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getPublicSiteData } from "@/lib/queries";
import { PublicShell } from "@/components/layout/PublicShell";
import {
  AnimatedCounter,
  DentixButton,
  RevealBlock,
  StaggerCard,
  StaggerContainer,
} from "@/components/ui/MotionPrimitives";
import { getOptimizedCloudinaryUrl } from "@/lib/cloudinary-url";
import { MobileCarousel } from "@/components/ui/MobileCarousel";
import { HowWeWorkAccordion, type HowWeWorkStep } from "@/components/about/HowWeWorkAccordion";
import { ArrowUpRight, Star } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Clinic",
  description: "Learn about MT Multi Speciality Dental Clinic, our team, how we work, and patient reviews.",
};

async function AboutContent() {
  const { settings, navigation, sections, doctors, treatments, testimonials, whatsapp } =
    await getPublicSiteData();

  const intro = sections.find((s) => s.section_key === "intro");
  const howWeWorkSection = sections.find((s) => s.section_key === "about_how_we_work");
  const ctaSection = sections.find((s) => s.section_key === "cta");

  const stats = intro?.content_json?.stats || [];
  const howSteps = (howWeWorkSection?.content_json?.steps as HowWeWorkStep[] | undefined) || [];

  return (
    <PublicShell
      settings={settings}
      navigation={navigation}
      treatments={treatments}
      doctors={doctors}
      whatsapp={whatsapp}
    >
      <div className="flex flex-col w-full px-3 gap-3 pb-3 pt-2 bg-[#f5f5f5]">
        {/* 1. Rounded Hero */}
        <section className="relative w-full rounded-[20px] sm:rounded-[24px] overflow-hidden aspect-[3/4] sm:aspect-auto sm:min-h-[590px] lg:min-h-[620px] flex flex-col justify-end items-center text-center p-6 sm:p-12 lg:p-16 bg-[#1e261f]">
          <img
            src={
              intro?.image_url
                ? getOptimizedCloudinaryUrl(intro.image_url, { width: 1800 })
                : "/images/demo/clinic-building.jpg"
            }
            alt={settings.clinic_name}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
          <div className="relative z-10 space-y-2.5 sm:space-y-3 max-w-2xl mx-auto text-white flex flex-col items-center">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-[11px] sm:text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#C7EF54]" />
              <span>{intro?.eyebrow || "Our Clinic"}</span>
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-semibold tracking-[-0.03em] leading-[1.08]">
              {intro?.title || "20 Years Of Dental Excellence"}
            </h1>
          </div>
        </section>

        {/* 2. Our Mission + Counters */}
        <section className="rounded-[24px] bg-white p-8 sm:p-12 lg:p-16 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#4A5E00]">
                Our Mission
              </span>
            </div>
            <RevealBlock className="lg:col-span-8 space-y-6">
              <p className="text-2xl sm:text-3xl font-medium tracking-tight text-[#181C12] leading-snug">
                {intro?.description ||
                  "Dedicated to precision multi-speciality dental care, modern diagnostics, and unhurried consultations."}
              </p>
              <DentixButton href="/book" variant="olive" size="md">
                Book Online
              </DentixButton>
            </RevealBlock>
          </div>

          {stats.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-[#e5e7eb]">
              {stats.map((s, idx) => (
                <div key={idx} className="border-l-2 border-[#C7EF54] pl-5">
                  <p className="text-4xl font-bold text-[#181C12]">
                    <AnimatedCounter value={s.value} suffix={s.suffix || ""} />
                  </p>
                  <p className="text-sm text-[#52525b] mt-1">{s.label}</p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* 3. Our Team */}
        <section className="rounded-[24px] bg-white p-6 sm:p-8 lg:p-10 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 max-w-[1120px] mx-auto">
            <RevealBlock className="space-y-2">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#f5f5f5] text-xs font-semibold text-[#181C12]">
                <span className="w-2 h-2 rounded-full bg-[#C7EF54]" />
                <span>Our Team</span>
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-semibold tracking-[-0.03em] text-[#181C12]">
                Meet The Hands That Transform Smiles
              </h2>
            </RevealBlock>
            <DentixButton href="/doctors" variant="outline" size="sm">
              All Dentists
            </DentixButton>
          </div>

          {doctors.filter((d) => d.show_on_home !== false).length === 0 ? (
            <div className="rounded-[20px] border border-dashed border-[#e5e7eb] bg-[#f5f5f5] p-10 text-center text-sm text-[#52525b]">
              Add specialists and tick &quot;Show on Homepage&quot; in Admin → Doctors.
            </div>
          ) : (
            <>
              <MobileCarousel arrowTopClass="top-[40%]">
                {doctors
                  .filter((d) => d.show_on_home !== false)
                  .slice(0, 3)
                  .map((doc) => (
                    <div key={doc.id} className="group space-y-4">
                      <Link href={`/dentists/${doc.slug}`} className="block space-y-4">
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
                              No portrait
                            </div>
                          )}
                        </div>
                        <div className="flex items-center justify-between gap-3 px-1">
                          <div>
                            <h3 className="text-lg font-semibold text-[#181C12]">{doc.name}</h3>
                            <p className="text-xs text-[#52525b]">{doc.specialization}</p>
                          </div>
                          <span
                            aria-hidden="true"
                            className="w-10 h-10 rounded-full border border-[#e5e7eb] flex items-center justify-center text-[#181C12] shrink-0"
                          >
                            <ArrowUpRight className="w-4 h-4" />
                          </span>
                        </div>
                      </Link>
                    </div>
                  ))}
              </MobileCarousel>

              <StaggerContainer className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-[1120px] mx-auto">
                {doctors
                  .filter((d) => d.show_on_home !== false)
                  .slice(0, 3)
                  .map((doc) => (
                  <StaggerCard key={doc.id} className="group space-y-4">
                    <Link href={`/dentists/${doc.slug}`} className="block space-y-4">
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
                            No portrait
                          </div>
                        )}
                      </div>
                      <div className="flex items-center justify-between gap-3 px-1">
                        <div>
                          <h3 className="text-lg font-semibold text-[#181C12]">{doc.name}</h3>
                          <p className="text-xs sm:text-sm text-[#52525b]">{doc.specialization}</p>
                        </div>
                        <span
                          aria-hidden="true"
                          className="w-10 h-10 rounded-full border border-[#e5e7eb] flex items-center justify-center text-[#181C12] group-hover:bg-[#C7EF54] group-hover:border-[#B3DC3E] transition-colors shrink-0"
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </div>
                    </Link>
                  </StaggerCard>
                ))}
              </StaggerContainer>
            </>
          )}
        </section>

        {/* 4. How We Work Interactive Accordion (Seeded from Supabase homepage_sections: about_how_we_work) */}
        <HowWeWorkAccordion
          eyebrow={howWeWorkSection?.eyebrow}
          title={howWeWorkSection?.title}
          steps={howSteps}
        />

        {/* 5. Testimonials (Seeded from Supabase testimonials table) */}
        <section className="rounded-[24px] bg-white p-6 sm:p-10 lg:p-14 space-y-10">
          <RevealBlock className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f5f5f5] text-xs font-semibold text-[#181C12]">
              <span className="w-2 h-2 rounded-full bg-[#C7EF54]" />
              <span>Testimonials</span>
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-[-0.03em] text-[#181C12]">
              What Our Patients Say
            </h2>
          </RevealBlock>

          {testimonials.length === 0 ? (
            <div className="rounded-[20px] border border-dashed border-[#e5e7eb] bg-[#f5f5f5] p-10 text-center text-sm text-[#52525b]">
              Add patient reviews in Admin → Testimonials to display them here.
            </div>
          ) : (
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {testimonials.map((t) => (
                <StaggerCard
                  key={t.id}
                  className="rounded-[22px] bg-[#f5f5f5] border border-[#e5e7eb] p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#4A5E00] text-[#4A5E00]" />
                      ))}
                    </div>
                    <p className="text-sm text-[#181C12] leading-relaxed">“{t.review_content}”</p>
                  </div>
                  <div className="flex items-center gap-3 pt-3 border-t border-[#e5e7eb]">
                    {t.patient_photo_url ? (
                      <img
                        src={getOptimizedCloudinaryUrl(t.patient_photo_url, { width: 120 })}
                        alt={t.patient_name}
                        className="w-9 h-9 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-9 h-9 rounded-full bg-[#C7EF54] text-[#181C12] font-bold flex items-center justify-center text-xs">
                        {t.patient_name.charAt(0).toUpperCase()}
                      </div>
                    )}
                    <div>
                      <p className="text-xs font-bold text-[#181C12]">{t.patient_name}</p>
                      {t.treatment_name && (
                        <p className="text-[11px] text-[#52525b]">{t.treatment_name}</p>
                      )}
                    </div>
                  </div>
                </StaggerCard>
              ))}
            </StaggerContainer>
          )}
        </section>

        {/* 6. Compact Rectangular Final CTA */}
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

export default function AboutPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f5f5f5]" />}>
      <AboutContent />
    </Suspense>
  );
}
