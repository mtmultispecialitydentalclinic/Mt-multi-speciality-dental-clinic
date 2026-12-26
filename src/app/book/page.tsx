import React, { Suspense } from "react";
import type { Metadata } from "next";
import { getPublicSiteData } from "@/lib/queries";
import { PublicShell } from "@/components/layout/PublicShell";
import { BottomCtaBanner } from "@/components/layout/BottomCtaBanner";
import { AppointmentBookingForm } from "@/components/booking/AppointmentBookingForm";
import { DentixButton } from "@/components/ui/MotionPrimitives";
import { getOptimizedCloudinaryUrl } from "@/lib/cloudinary-url";
import { buildWhatsAppClickToChatUrl } from "@/lib/whatsapp";
import { ChevronRight, Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone, Star } from "lucide-react";

function resolveGoogleMapsEmbedUrl(
  embedInput?: string | null,
  mapsUrl?: string | null,
  address?: string | null,
  clinicName?: string | null
): string | null {
  const raw = (embedInput || "").trim();
  if (raw) {
    // Handle case where admin pasted a full <iframe src="..."> snippet
    const iframeMatch = /src=["']([^"']+)["']/i.exec(raw);
    if (iframeMatch?.[1]) return iframeMatch[1];
    if (raw.startsWith("http://") || raw.startsWith("https://")) {
      if (raw.includes("/maps/embed") || raw.includes("output=embed")) return raw;
      return `https://www.google.com/maps?q=${encodeURIComponent(raw)}&output=embed`;
    }
  }
  const fallbackQuery = address || clinicName;
  if (mapsUrl || fallbackQuery) {
    return `https://www.google.com/maps?q=${encodeURIComponent(
      fallbackQuery || mapsUrl || ""
    )}&output=embed`;
  }
  return null;
}

export const metadata: Metadata = {
  title: "Book Dental Appointment in Wandoor",
  description:
    "Schedule your dental consultation online or via WhatsApp with MT Multi-Speciality Dental Clinic in Wandoor, Malappuram, Kerala.",
  alternates: {
    canonical: "/book",
  },
  openGraph: {
    title: "Book Dental Appointment in Wandoor",
    description:
      "Schedule your dental consultation online or via WhatsApp with MT Multi-Speciality Dental Clinic in Wandoor, Malappuram, Kerala.",
    url: "/book",
  },
};

async function BookContent({
  searchParams,
}: {
  searchParams: Promise<{ doctor?: string; treatment?: string; service?: string }>;
}) {
  const params = await searchParams;
  const { settings, navigation, sections, doctors, treatments, whatsapp } =
    await getPublicSiteData();
  const matchedTreatment = params.treatment
    ? params.treatment
    : params.service
    ? treatments.find((t) => t.slug === params.service)?.id || ""
    : "";
  const bookHero = sections.find((s) => s.section_key === "book_hero");
  const bookHeroImg = bookHero?.image_url
    ? getOptimizedCloudinaryUrl(bookHero.image_url, { width: 1600 })
    : "/images/demo/hero.jpg";
  const waPhone = whatsapp.whatsapp_number || settings.whatsapp_number;
  const waUrl =
    whatsapp.is_enabled && waPhone
      ? buildWhatsAppClickToChatUrl(
          waPhone,
          `Hello ${settings.clinic_name}, I would like to book a consultation.`
        )
      : null;

  return (
    <PublicShell
      settings={settings}
      navigation={navigation}
      treatments={treatments}
      doctors={doctors}
      whatsapp={whatsapp}
      hideFloatingWhatsAppOnMobile
    >
      <div className="flex flex-col w-full px-2 gap-2.5 pb-3 pt-2 bg-[#f5f5f5]">
        {/* Full-Width Rounded Hero Image Banner (Editable in Admin -> Homepage Sections -> Book Online) */}
        <section className="relative rounded-[24px] overflow-hidden min-h-[280px] sm:min-h-[360px] flex flex-col justify-end p-7 sm:p-12 lg:p-14 bg-[#1e261f]">
          <img
            src={bookHeroImg}
            alt={bookHero?.title || "Book Online"}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 " />
          <div className="relative z-10">
            <h1 className="text-4xl sm:text-5xl lg:text-[60px] font-semibold tracking-[-0.03em] text-black">
              {bookHero?.title || "Book Online"}
            </h1>
          </div>
        </section>

        {/* 50/50 Split: Book a Consultation Form + Contact Info */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-start">
          <div
            id="booking-form"
            className="lg:col-span-7 rounded-[24px] bg-white p-6 sm:p-10 space-y-6 scroll-mt-24"
          >
            <div className="space-y-1">
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#181C12]">
                Book a Consultation
              </h2>
              <p className="text-sm text-[#52525b]">
                Our team will get back to you within 24h to arrange the best time for you.
              </p>
            </div>
            <AppointmentBookingForm
              key={`${params.doctor || ""}-${matchedTreatment}`}
              doctors={doctors}
              treatments={treatments}
              whatsapp={whatsapp}
              clinicName={settings.clinic_name}
              initialDoctorId={params.doctor || ""}
              initialTreatmentId={matchedTreatment}
            />
          </div>

          <div className="lg:col-span-5 space-y-3">
            <div className="rounded-[24px] bg-white p-6 sm:p-10 space-y-6">
              <div className="space-y-1">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#181C12]">
                  Contact Info
                </h2>
                <p className="text-sm text-[#52525b]">
                  Don&apos;t hesitate to reach out, we&apos;ll answer all questions.
                </p>
              </div>

              <div className="divide-y divide-[#e5e7eb]">
                <div className="py-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="w-10 h-10 rounded-full bg-[#F6FBE0] text-[#4A5E00] flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-xs text-[#52525b]">Phone number</p>
                      <p className="text-sm font-semibold text-[#181C12]">
                        {settings.primary_phone || "Configure in Admin Settings"}
                      </p>
                    </div>
                  </div>
                  {settings.primary_phone && (
                    <a
                      href={`tel:${settings.primary_phone}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#4A5E00] hover:underline"
                    >
                      <span>Call</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                <div className="py-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="w-10 h-10 rounded-full bg-[#F6FBE0] text-[#4A5E00] flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-xs text-[#52525b]">Address</p>
                      <p className="text-sm font-semibold text-[#181C12]">
                        {settings.address || "Configure address in Admin Settings"}
                      </p>
                    </div>
                  </div>
                  {settings.google_maps_url && (
                    <a
                      href={settings.google_maps_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#4A5E00] hover:underline shrink-0"
                    >
                      <span>See Map</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                <div className="py-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="w-10 h-10 rounded-full bg-[#F6FBE0] text-[#4A5E00] flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-xs text-[#52525b]">Email & WhatsApp</p>
                      <p className="text-sm font-semibold text-[#181C12]">
                        {settings.email || "Configure email in Admin Settings"}
                      </p>
                    </div>
                  </div>
                  {waUrl && (
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#4A5E00] hover:underline shrink-0"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Chat</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                <div className="pt-4 flex items-center gap-3.5">
                  <span className="w-10 h-10 rounded-full bg-[#F6FBE0] text-[#4A5E00] flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-xs text-[#52525b]">Working Hours</p>
                    <p className="text-sm font-semibold text-[#181C12]">
                      {settings.opening_hours || "Configure working hours in Admin Settings"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {(() => {
              const mapSrc = resolveGoogleMapsEmbedUrl(
                settings.google_maps_embed_url,
                settings.google_maps_url,
                settings.address,
                settings.clinic_name
              );
              if (!mapSrc) return null;
              const openMapsHref =
                settings.google_maps_url ||
                `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  settings.address || settings.clinic_name
                )}`;
              return (
                <div className="relative rounded-[24px] overflow-hidden bg-white border border-[#e5e7eb] h-[340px] sm:h-[360px]">
                  <a
                    href={openMapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white text-[#1a73e8] text-xs font-semibold shadow-md border border-[#e5e7eb] hover:bg-[#f8fafc] transition-colors"
                  >
                    <span>Open in Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <iframe
                    src={mapSrc}
                    title="Clinic Location Map"
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              );
            })()}
          </div>
        </section>

        {/* Bottom 2-Card Compact CTA */}
        <BottomCtaBanner
          ctaSection={sections.find((s) => s.section_key === "cta")}
          heroSection={sections.find((s) => s.section_key === "hero")}
          settings={settings}
        />
      </div>
    </PublicShell>
  );
}

export default function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ doctor?: string; treatment?: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f5f5f5]" />}>
      <BookContent searchParams={searchParams} />
    </Suspense>
  );
}
