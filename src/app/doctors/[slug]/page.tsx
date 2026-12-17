import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublicSiteData } from "@/lib/queries";
import { PublicShell } from "@/components/layout/PublicShell";
import {
  DentixButton,
  GoogleReviewBadge,
  RevealBlock,
  StaggerCard,
  StaggerContainer,
} from "@/components/ui/MotionPrimitives";
import { getOptimizedCloudinaryUrl } from "@/lib/cloudinary-url";
import { buildWhatsAppClickToChatUrl, renderWhatsAppTemplate } from "@/lib/whatsapp";
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  Calendar,
  Clock,
  Crosshair,
  GraduationCap,
  MessageCircle,
} from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { doctors, settings } = await getPublicSiteData();
  const doctor = doctors.find((d) => d.slug === slug);
  if (!doctor) return { title: `Specialist | ${settings.clinic_name}` };
  return {
    title: `${doctor.name} | ${settings.clinic_name}`,
    description:
      doctor.bio ||
      `${doctor.name} — ${doctor.specialization} (${doctor.qualification}) at ${settings.clinic_name}.`,
  };
}

async function DoctorDetailContent({ slug }: { slug: string }) {
  const { settings, navigation, sections, doctors, treatments, whatsapp } =
    await getPublicSiteData();

  const doctor = doctors.find((d) => d.slug === slug);
  if (!doctor) notFound();

  const waTargetPhone = whatsapp.whatsapp_number || settings.whatsapp_number;
  const docWaMsg = renderWhatsAppTemplate(
    `Hello {{clinic_name}}, I would like to book an appointment with {{doctor_name}}.`,
    { clinic_name: settings.clinic_name, doctor_name: doctor.name }
  );
  const docWaUrl =
    doctor.whatsapp_enabled && whatsapp.is_enabled && waTargetPhone
      ? buildWhatsAppClickToChatUrl(waTargetPhone, docWaMsg)
      : null;

  const doctorServices = (doctor.service_ids || [])
    .map((id) => treatments.find((t) => t.id === id))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const certifications = (doctor.certifications || []).filter(
    (c) => c.prefix || c.description
  );

  const otherDoctors = doctors.filter((d) => d.id !== doctor.id).slice(0, 3);
  const ctaSection = sections.find((s) => s.section_key === "cta");
  const heroSection = sections.find((s) => s.section_key === "hero");
  const heroJson = (heroSection?.content_json || {}) as {
    review_rating?: string;
    review_count?: string;
  };

  const doctorImageUrl = doctor.image_url
    ? getOptimizedCloudinaryUrl(doctor.image_url, { width: 1200 })
    : null;

  return (
    <PublicShell
      settings={settings}
      navigation={navigation}
      treatments={treatments}
      doctors={doctors}
      whatsapp={whatsapp}
    >
      <div className="flex flex-col w-full px-3 gap-3 pb-3 pt-2 bg-[#f5f5f5]">
        {/* Main Profile Card (Sticky Left Portrait + Scrolling Right Details) */}
        <section className="rounded-[24px] bg-white p-5 sm:p-10 lg:p-14 space-y-6">
          <Link
            href="/dentists"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#52525b] hover:text-[#181C12] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Specialists</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Desktop Left Sticky Portrait */}
            <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-[20px] overflow-hidden aspect-[3/4] bg-[#f5f5f5]">
                {doctorImageUrl ? (
                  <img
                    src={doctorImageUrl}
                    alt={doctor.name}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-sm text-[#52525b]">
                    No photo uploaded
                  </div>
                )}
              </div>
            </div>

            {/* Right Scrolling Details */}
            <div className="lg:col-span-6 space-y-8">
              <div className="space-y-3">
                <h1 className="text-3xl sm:text-[48px] font-semibold tracking-[-0.04em] leading-[1.15] text-[#181C12]">
                  {doctor.name}
                </h1>
                <p className="text-base sm:text-lg text-[#52525b] font-medium">
                  {doctor.specialization}
                  {doctor.qualification ? ` · ${doctor.qualification}` : ""}
                </p>
              </div>

              {/* Mobile Portrait (Between title & description like Dentix) */}
              <div className="lg:hidden rounded-[20px] overflow-hidden aspect-[3/4] bg-[#f5f5f5]">
                {doctorImageUrl ? (
                  <img
                    src={doctorImageUrl}
                    alt={doctor.name}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-sm text-[#52525b]">
                    No photo uploaded
                  </div>
                )}
              </div>

              {doctor.bio && (
                <p className="text-[15px] sm:text-[17px] text-[#3f3f46] leading-relaxed whitespace-pre-line">
                  {doctor.bio}
                </p>
              )}

              {/* Metadata Table (Experience, Education, Expertise, Availability) */}
              <div className="divide-y divide-[#e5e7eb] border-y border-[#e5e7eb]">
                {doctor.experience_years > 0 && (
                  <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-6">
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-[#71717a] shrink-0">
                      <Building2 className="w-4 h-4 text-[#4A5E00]" />
                      <span>Experience</span>
                    </span>
                    <span className="text-sm sm:text-[15px] font-semibold text-[#181C12] sm:text-right">
                      {doctor.experience_years} Years
                    </span>
                  </div>
                )}

                {doctor.education && (
                  <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-6">
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-[#71717a] shrink-0">
                      <GraduationCap className="w-4 h-4 text-[#4A5E00]" />
                      <span>Education</span>
                    </span>
                    <span className="text-sm sm:text-[15px] font-semibold text-[#181C12] sm:text-right">
                      {doctor.education}
                    </span>
                  </div>
                )}

                {doctor.expertise && (
                  <div className="py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-1.5 sm:gap-6">
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-[#71717a] shrink-0">
                      <Crosshair className="w-4 h-4 text-[#4A5E00]" />
                      <span>Expertise</span>
                    </span>
                    <span className="text-sm sm:text-[15px] font-semibold text-[#181C12] sm:text-right">
                      {doctor.expertise}
                    </span>
                  </div>
                )}

                {(doctor.available_days || doctor.available_hours) && (
                  <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-6">
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-[#71717a] shrink-0">
                      {doctor.available_days ? (
                        <Calendar className="w-4 h-4 text-[#4A5E00]" />
                      ) : (
                        <Clock className="w-4 h-4 text-[#4A5E00]" />
                      )}
                      <span>Availability</span>
                    </span>
                    <span className="text-sm sm:text-[15px] font-semibold text-[#181C12] sm:text-right">
                      {[doctor.available_days, doctor.available_hours]
                        .filter(Boolean)
                        .join(" · ")}
                    </span>
                  </div>
                )}
              </div>

              {/* Primary CTA Row */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex-1 min-w-[220px]">
                  <DentixButton
                    href={`/book?doctor=${doctor.id}`}
                    variant="olive"
                    size="lg"
                    className="w-full justify-between"
                  >
                    Book a Consultation
                  </DentixButton>
                </div>

                {docWaUrl && (
                  <a
                    href={docWaUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Chat on WhatsApp for ${doctor.name}`}
                    className="h-[52px] px-5 rounded-full bg-[#eef4e2] text-[#4A5E00] hover:bg-[#C7EF54] hover:text-[#181C12] inline-flex items-center justify-center gap-2 text-sm font-semibold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>
                )}

                {doctor.linkedin_url && (
                  <a
                    href={doctor.linkedin_url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${doctor.name} LinkedIn`}
                    className="w-[52px] h-[52px] rounded-full bg-[#f0f5e4] text-[#4A5E00] hover:bg-[#C7EF54] hover:text-[#181C12] inline-flex items-center justify-center transition-colors shrink-0"
                  >
                    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                    </svg>
                  </a>
                )}
              </div>

              {/* Certifications */}
              {certifications.length > 0 && (
                <div className="space-y-4 pt-2">
                  <h2 className="text-2xl sm:text-[32px] font-semibold tracking-[-0.03em] text-[#181C12]">
                    Certifications
                  </h2>
                  <ul className="space-y-2.5">
                    {certifications.map((cert, i) => (
                      <li key={i} className="text-[15px] text-[#3f3f46] leading-relaxed">
                        {cert.prefix && (
                          <strong className="font-semibold text-[#181C12]">
                            {cert.prefix}
                          </strong>
                        )}
                        {cert.prefix && cert.description ? " — " : ""}
                        {cert.description}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Offered Services */}
              {doctorServices.length > 0 && (
                <div className="space-y-4 pt-2">
                  <h2 className="text-2xl sm:text-[32px] font-semibold tracking-[-0.03em] text-[#181C12]">
                    Offered services
                  </h2>
                  <div className="space-y-3">
                    {doctorServices.map((service) => (
                      <Link
                        key={service.id}
                        href={`/services/${service.slug}`}
                        className="group flex items-center justify-between gap-4 rounded-2xl border border-[#e5e7eb] bg-white p-3.5 sm:p-4 hover:border-[#C7EF54] shadow-xs transition-all"
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          {service.image_url && (
                            <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#f5f5f5] shrink-0">
                              <img
                                src={getOptimizedCloudinaryUrl(service.image_url, {
                                  width: 200,
                                })}
                                alt={service.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          )}
                          <span className="text-base font-semibold text-[#181C12] truncate">
                            {service.name}
                          </span>
                        </div>
                        <span className="w-9 h-9 rounded-full border border-[#e5e7eb] flex items-center justify-center text-[#181C12] group-hover:bg-[#C7EF54] group-hover:border-[#C7EF54] transition-colors shrink-0">
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Bottom CTA */}
              <div className="pt-2">
                <DentixButton
                  href={`/book?doctor=${doctor.id}`}
                  variant="olive"
                  size="lg"
                  className="w-full justify-between"
                >
                  Book a Consultation
                </DentixButton>
              </div>
            </div>
          </div>
        </section>

        {/* Other Specialists */}
        {otherDoctors.length > 0 && (
          <section className="rounded-[24px] bg-white p-6 sm:p-10 lg:p-14 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <RevealBlock className="space-y-3">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f5f5f5] text-xs font-semibold text-[#181C12]">
                  <span className="w-2 h-2 rounded-full bg-[#C7EF54]" />
                  <span>Other Specialists</span>
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-[-0.03em] text-[#181C12]">
                  Meet More of Our Experts
                </h2>
              </RevealBlock>
              <DentixButton href="/dentists" variant="outline" size="sm">
                All Dentists
              </DentixButton>
            </div>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {otherDoctors.map((doc) => (
                <StaggerCard key={doc.id} className="group space-y-3">
                  <Link href={`/dentists/${doc.slug}`} className="block space-y-3">
                    <div className="rounded-[20px] overflow-hidden aspect-[3/4] bg-[#f5f5f5]">
                      {doc.image_url ? (
                        <img
                          src={getOptimizedCloudinaryUrl(doc.image_url, { width: 800 })}
                          alt={doc.name}
                          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-sm text-[#52525b]">
                          No photo uploaded
                        </div>
                      )}
                    </div>
                    <div className="flex items-center justify-between gap-3 px-1">
                      <div>
                        <h3 className="text-lg font-semibold text-[#181C12]">{doc.name}</h3>
                        <p className="text-xs sm:text-sm text-[#52525b]">{doc.specialization}</p>
                      </div>
                      <span className="w-10 h-10 rounded-full border border-[#e5e7eb] flex items-center justify-center text-[#181C12] group-hover:bg-[#C7EF54] group-hover:border-[#C7EF54] transition-colors shrink-0">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </Link>
                </StaggerCard>
              ))}
            </StaggerContainer>
          </section>
        )}

        {/* Dynamic Appointment CTA Banner (from Supabase cta section) */}
        {ctaSection && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-3">
            {ctaSection.image_url && (
              <div className="lg:col-span-4 rounded-[24px] overflow-hidden h-[220px] lg:h-[250px] bg-white">
                <img
                  src={getOptimizedCloudinaryUrl(ctaSection.image_url, { width: 900 })}
                  alt={ctaSection.title || settings.clinic_name}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div
              className={`${
                ctaSection.image_url ? "lg:col-span-8" : "lg:col-span-12"
              } rounded-[24px] bg-[#C7EF54] text-[#181C12] p-7 sm:p-10 lg:px-12 lg:py-9 flex flex-col justify-between gap-6`}
            >
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-[-0.04em] leading-[1.06] max-w-xl">
                {ctaSection.title}
              </h2>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <GoogleReviewBadge
                  doctors={doctors}
                  rating={heroJson.review_rating || "4.8"}
                  reviewCount={heroJson.review_count || "168 Reviews on Google"}
                  variant="light"
                />
                <DentixButton
                  href={ctaSection.cta_primary_href || "/book"}
                  variant="white"
                  size="lg"
                >
                  {ctaSection.cta_primary_label || "Book Online"}
                </DentixButton>
              </div>
            </div>
          </section>
        )}
      </div>
    </PublicShell>
  );
}

export default function DoctorDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f5f5f5]" />}>
      <DoctorDetailPageWrapper params={params} />
    </Suspense>
  );
}

async function DoctorDetailPageWrapper({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <DoctorDetailContent slug={slug} />;
}
