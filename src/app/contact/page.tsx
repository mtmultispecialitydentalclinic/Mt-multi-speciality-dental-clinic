import React, { Suspense } from "react";
import type { Metadata } from "next";
import { getPublicSiteData } from "@/lib/queries";
import { PublicShell } from "@/components/layout/PublicShell";
import { AppointmentBookingForm } from "@/components/booking/AppointmentBookingForm";
import { DentixButton } from "@/components/ui/MotionPrimitives";
import { buildWhatsAppClickToChatUrl } from "@/lib/whatsapp";
import { ChevronRight, Clock, Mail, MapPin, MessageCircle, Phone, Star } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us | Wandoor, Malappuram",
  description:
    "Contact MT Multi-Speciality Dental Clinic at MKH Building, Angadipoyil Bus Stand, Wandoor, Kerala 679328. View phone, location map, and book a consultation.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Us | Wandoor, Malappuram",
    description:
      "Contact MT Multi-Speciality Dental Clinic at MKH Building, Angadipoyil Bus Stand, Wandoor, Kerala 679328. View phone, location map, and book a consultation.",
    url: "/contact",
  },
};

async function ContactContent() {
  const { settings, navigation, doctors, treatments, whatsapp } = await getPublicSiteData();
  const waPhone = whatsapp.whatsapp_number || settings.whatsapp_number;
  const waUrl =
    whatsapp.is_enabled && waPhone
      ? buildWhatsAppClickToChatUrl(
          waPhone,
          `Hello ${settings.clinic_name}, I have a question regarding an appointment.`
        )
      : null;

  return (
    <PublicShell
      settings={settings}
      navigation={navigation}
      treatments={treatments}
      doctors={doctors}
      whatsapp={whatsapp}
    >
      <div className="flex flex-col w-full px-2 gap-2.5 pb-3 pt-2 bg-[#f5f5f5]">
        {/* Full-Width Rounded Hero Card */}
        <section className="relative rounded-[24px] overflow-hidden min-h-[300px] sm:min-h-[360px] flex flex-col justify-end p-7 sm:p-12 lg:p-14 bg-[#1e261f]">
          <img
            src="/images/hero-dental-temp.jpg"
            alt="Contact Us"
            className="absolute inset-0 w-full h-full object-cover object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent" />
          <div className="relative z-10">
            <h1 className="text-4xl sm:text-5xl lg:text-[60px] font-semibold tracking-[-0.03em] text-white">
              Contact Us
            </h1>
          </div>
        </section>

        {/* 50/50 Split: Book a Consultation + Contact Info */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-start">
          <div className="lg:col-span-6 rounded-[24px] bg-white p-6 sm:p-10 space-y-6">
            <div className="space-y-1">
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#111111]">
                Book a Consultation
              </h2>
              <p className="text-sm text-[#52525b]">
                Our team will get back to you within 24h to arrange the best time for you.
              </p>
            </div>
            <AppointmentBookingForm
              doctors={doctors}
              treatments={treatments}
              whatsapp={whatsapp}
              clinicName={settings.clinic_name}
            />
          </div>

          <div className="lg:col-span-6 space-y-3">
            <div className="rounded-[24px] bg-white p-6 sm:p-10 space-y-6">
              <div className="space-y-1">
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#111111]">
                  Contact Info
                </h2>
                <p className="text-sm text-[#52525b]">
                  Visit MT Multi-Speciality Dental Clinic at MKH Building, Angadipoyil Bus Stand, Wandoor, Kerala 679328, or reach out with your questions.
                </p>
              </div>

              <div className="divide-y divide-[#e5e7eb]">
                <div className="py-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="w-10 h-10 rounded-full bg-[#eef4e2] text-[#5b7a12] flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-xs text-[#52525b]">Phone number</p>
                      <p className="text-sm font-semibold text-[#111111]">
                        {settings.primary_phone || "Configure in Admin Settings"}
                      </p>
                    </div>
                  </div>
                  {settings.primary_phone && (
                    <a
                      href={`tel:${settings.primary_phone}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#5b7a12] hover:underline"
                    >
                      <span>Call</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                <div className="py-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="w-10 h-10 rounded-full bg-[#eef4e2] text-[#5b7a12] flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-xs text-[#52525b]">Address</p>
                      <p className="text-sm font-semibold text-[#111111]">
                        {settings.address || "Configure address in Admin Settings"}
                      </p>
                    </div>
                  </div>
                  {settings.google_maps_url && (
                    <a
                      href={settings.google_maps_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#5b7a12] hover:underline shrink-0"
                    >
                      <span>See Map</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                <div className="py-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="w-10 h-10 rounded-full bg-[#eef4e2] text-[#5b7a12] flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-xs text-[#52525b]">Email & WhatsApp</p>
                      <p className="text-sm font-semibold text-[#111111]">
                        {settings.email || "Configure email in Admin Settings"}
                      </p>
                    </div>
                  </div>
                  {waUrl ? (
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#5b7a12] hover:underline shrink-0"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Chat</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </a>
                  ) : null}
                </div>

                <div className="pt-4 flex items-center gap-3.5">
                  <span className="w-10 h-10 rounded-full bg-[#eef4e2] text-[#5b7a12] flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-xs text-[#52525b]">Working Hours</p>
                    <p className="text-sm font-semibold text-[#111111]">
                      {settings.opening_hours || "Configure working hours in Admin Settings"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Dentix 2-Card Compact Final CTA */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-3">
          <div className="lg:col-span-4 rounded-[24px] overflow-hidden h-[220px] lg:h-[250px] bg-white">
            <img
              src="/images/demo/cta-inspection.jpg"
              alt={settings.clinic_name}
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="lg:col-span-8 rounded-[24px] bg-[#C7EF54] text-[#181C12] p-7 sm:p-9 lg:p-10 min-h-[220px] lg:h-[250px] flex flex-col justify-between gap-6">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight max-w-xl">
              We&apos;ll give you a reason to smile more. Sign up today.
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

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f5f5f5]" />}>
      <ContactContent />
    </Suspense>
  );
}
