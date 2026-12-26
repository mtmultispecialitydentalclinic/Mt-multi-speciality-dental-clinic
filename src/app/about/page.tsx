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
import { getPublicClinicStats } from "@/lib/clinic-stats";
import { MobileCarousel } from "@/components/ui/MobileCarousel";
import { BottomCtaBanner } from "@/components/layout/BottomCtaBanner";
import { HowWeWorkAccordion, type HowWeWorkStep } from "@/components/about/HowWeWorkAccordion";
import { ArrowUpRight, ExternalLink, MessageSquarePlus, Star } from "lucide-react";

const GOOGLE_REVIEWS_LINK =
  "https://www.google.com/maps/place/MT+multispeciality+dental+clinic/@11.1960065,76.2368129,854m/data=!3m1!1e3!4m18!1m9!3m8!1s0x3ba6317d3958f781:0x2cbee78e05b5d5f!2sMT+multispeciality+dental+clinic!8m2!3d11.1960065!4d76.2368129!9m1!1b1!16s%2Fg%2F11fjtgx9rh!3m7!1s0x3ba6317d3958f781:0x2cbee78e05b5d5f!8m2!3d11.1960065!4d76.2368129!9m1!1b1!16s%2Fg%2F11fjtgx9rh?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D";

export const metadata: Metadata = {
  title: "About Our Dental Clinic in Wandoor",
  description:
    "Learn about MT Multi-Speciality Dental Clinic in Wandoor, Malappuram, Kerala — 8+ years of healthcare experience, specialist dental care, and patient-focused consultations.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Our Dental Clinic in Wandoor",
    description:
      "Learn about MT Multi-Speciality Dental Clinic in Wandoor, Malappuram, Kerala — 8+ years of healthcare experience, specialist dental care, and patient-focused consultations.",
    url: "/about",
  },
};

async function AboutContent() {
  const { settings, navigation, sections, doctors, treatments, testimonials, whatsapp } =
    await getPublicSiteData();

  const heroSection = sections.find((s) => s.section_key === "hero");
  const heroJson = (heroSection?.content_json || {}) as {
    review_rating?: string;
    review_count?: string;
    show_stars?: boolean;
  };
  const googleRating = heroJson.review_rating || "5.0";
  const googleReviewCount = heroJson.review_count || heroSection?.trust_text || "Reviews on Google";
  const googleNumericRating = Math.max(0, Math.min(5, Number.parseFloat(googleRating) || 5));

  const intro = sections.find((s) => s.section_key === "intro");
  const howWeWorkSection = sections.find((s) => s.section_key === "about_how_we_work");
  const ctaSection = sections.find((s) => s.section_key === "cta");

  const stats = getPublicClinicStats(intro?.content_json?.stats);
  const howSteps = (howWeWorkSection?.content_json?.steps as HowWeWorkStep[] | undefined) || [];

  return (
    <PublicShell
      settings={settings}
      navigation={navigation}
      treatments={treatments}
      doctors={doctors}
      whatsapp={whatsapp}
    >
      <div className="flex flex-col w-full px-2 gap-2.5 pb-3 pt-2 bg-[#f5f5f5]">
        {/* 1. Rounded Hero */}
        <section className="relative w-full rounded-[20px] sm:rounded-[24px] overflow-hidden aspect-[3/4] sm:aspect-auto sm:h-[calc(100svh-96px)] sm:min-h-[500px] sm:max-h-[620px] flex flex-col justify-end items-center text-center p-6 sm:p-12 lg:p-16 bg-[#1e261f]">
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
          <div className="flex flex-col items-center text-center gap-4 max-w-2xl mx-auto">
            <RevealBlock className="space-y-2 flex flex-col items-center">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#f5f5f5] text-xs font-semibold text-[#181C12]">
                <span className="w-2 h-2 rounded-full bg-[#C7EF54]" />
                <span>Our Team</span>
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-semibold tracking-[-0.03em] text-[#181C12]">
                Meet The Hands That Transform Smiles
              </h2>
            </RevealBlock>
            <DentixButton href="/dentists" variant="outline" size="sm">
              All Dentists
            </DentixButton>
          </div>

          {doctors.filter((d) => d.show_on_home === true).length === 0 ? (
            <div className="rounded-[20px] border border-dashed border-[#e5e7eb] bg-[#f5f5f5] p-10 text-center text-sm text-[#52525b]">
              Add specialists and tick &quot;Show on Homepage&quot; in Admin → Doctors.
            </div>
          ) : (
            <>
              <MobileCarousel arrowTopClass="top-[40%]">
                {doctors
                  .filter((d) => d.show_on_home === true)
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
                  .filter((d) => d.show_on_home === true)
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

        {/* 5. Testimonials (All visible testimonials from Admin) */}
        <section className="rounded-[24px] bg-white p-6 sm:p-10 lg:p-14 space-y-8 sm:space-y-10">
          <RevealBlock className="space-y-3 max-w-2xl mx-auto text-center flex flex-col items-center">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f5f5f5] text-xs font-semibold text-[#181C12]">
              <span className="w-2 h-2 rounded-full bg-[#C7EF54]" />
              <span>Testimonials</span>
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-[-0.03em] text-[#181C12]">
              What Our Patients Say
            </h2>
          </RevealBlock>

          {/* Google Review Summary Bar */}
          <div className="rounded-[20px] bg-[#f5f5f5] border border-[#e5e7eb]/80 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-full bg-white border border-[#e5e7eb] flex items-center justify-center shrink-0">
                <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                  />
                </svg>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-[#181C12]">{googleRating}</span>
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.round(googleNumericRating)
                            ? "fill-[#4A5E00] text-[#4A5E00]"
                            : "text-[#d4d4d8]"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-[#52525b] font-medium">{googleReviewCount}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={GOOGLE_REVIEWS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#e5e7eb] hover:bg-[#C7EF54] hover:border-[#B3DC3E] text-[#181C12] text-xs font-semibold transition-colors"
              >
                <span>View All Google Reviews</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={GOOGLE_REVIEWS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#4A5E00] hover:bg-[#3a4a00] text-white text-xs font-semibold transition-colors"
              >
                <MessageSquarePlus className="w-3.5 h-3.5" />
                <span>Write a Google Review</span>
              </a>
            </div>
          </div>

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
        <BottomCtaBanner
          ctaSection={ctaSection}
          heroSection={sections.find((s) => s.section_key === "hero")}
          settings={settings}
          testimonials={testimonials}
        />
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
