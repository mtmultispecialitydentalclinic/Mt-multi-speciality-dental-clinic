import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getPublicSiteData } from "@/lib/queries";
import { PublicShell } from "@/components/layout/PublicShell";
import { StaggerCard, StaggerContainer } from "@/components/ui/MotionPrimitives";
import { getOptimizedCloudinaryUrl } from "@/lib/cloudinary-url";
import { buildWhatsAppClickToChatUrl, renderWhatsAppTemplate } from "@/lib/whatsapp";
import { ArrowUpRight, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Dentists in Wandoor",
  description:
    "Meet the dental specialists at MT Multi-Speciality Dental Clinic in Wandoor, Malappuram, Kerala, and book your consultation online.",
  alternates: {
    canonical: "/dentists",
  },
  openGraph: {
    title: "Dentists in Wandoor",
    description:
      "Meet the dental specialists at MT Multi-Speciality Dental Clinic in Wandoor, Malappuram, Kerala, and book your consultation online.",
    url: "/dentists",
  },
};

async function DoctorsContent() {
  const { settings, navigation, sections, doctors, treatments, whatsapp } =
    await getPublicSiteData();
  const waTargetPhone = whatsapp.whatsapp_number || settings.whatsapp_number;
  const dentistsHero = sections.find((s) => s.section_key === "dentists_hero");
  const heroImg = dentistsHero?.image_url
    ? getOptimizedCloudinaryUrl(dentistsHero.image_url, { width: 1600 })
    : "/images/demo/hero.jpg";

  return (
    <PublicShell
      settings={settings}
      navigation={navigation}
      treatments={treatments}
      doctors={doctors}
      whatsapp={whatsapp}
    >
      <div className="flex flex-col w-full px-2 gap-2.5 pb-3 pt-2 bg-[#f5f5f5]">
        <section className="relative w-full rounded-[20px] sm:rounded-[24px] overflow-hidden aspect-[3/4] sm:aspect-auto sm:h-[calc(100svh-96px)] sm:min-h-[500px] sm:max-h-[620px] flex flex-col justify-end items-center text-center p-6 sm:p-12 lg:p-16 bg-[#1e261f]">
          <img
            src={
              dentistsHero?.image_url
                ? getOptimizedCloudinaryUrl(dentistsHero.image_url, { width: 1800 })
                : "/images/demo/hero.jpg"
            }
            alt={dentistsHero?.title || "Our Dentists"}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
          <div className="relative z-10 space-y-2.5 sm:space-y-3 text-white max-w-2xl mx-auto flex flex-col items-center">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-[11px] sm:text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#C7EF54]" />
              <span>{dentistsHero?.eyebrow || "Our Dentists"}</span>
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-semibold tracking-[-0.03em] leading-[1.08]">
              {dentistsHero?.title || "Meet The Team That Shapes Smiles"}
            </h1>
          </div>
        </section>

        <section className="rounded-[24px] bg-white p-6 sm:p-8 lg:p-10 space-y-6">

          {doctors.length === 0 ? (
            <div className="rounded-[24px] border border-dashed border-[#e5e7eb] bg-[#f5f5f5] p-14 text-center">
              <p className="font-semibold text-[#111111]">No doctors added yet</p>
              <p className="text-sm text-[#52525b] mt-1">
                Add specialists in Admin → Doctors to display them here.
              </p>
            </div>
          ) : (
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-[1120px] mx-auto">
              {[...doctors]
                .sort((a, b) => Number(b.show_on_home === true) - Number(a.show_on_home === true))
                .map((doc) => {
                const docWaMsg = renderWhatsAppTemplate(
                  `Hello {{clinic_name}}, I would like to book an appointment with {{doctor_name}}.`,
                  { clinic_name: settings.clinic_name, doctor_name: doc.name }
                );
                const docWaUrl =
                  doc.whatsapp_enabled && whatsapp.is_enabled && waTargetPhone
                    ? buildWhatsAppClickToChatUrl(waTargetPhone, docWaMsg)
                    : null;

                return (
                  <StaggerCard key={doc.id} className="group flex flex-col justify-between h-full gap-4">
                    <Link href={`/dentists/${doc.slug}`} className="flex-1 flex flex-col gap-4">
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

                      <div className="flex items-start justify-between gap-3 px-1">
                        <div>
                          <h3 className="text-lg font-semibold text-[#111111]">{doc.name}</h3>
                          <p className="text-xs sm:text-sm text-[#52525b]">
                            {doc.specialization} · {doc.qualification}
                          </p>
                        </div>
                        <span
                          aria-hidden="true"
                          className="w-10 h-10 rounded-full border border-[#e5e7eb] flex items-center justify-center text-[#111111] group-hover:bg-[#C7EF54] group-hover:border-[#C7EF54] transition-colors shrink-0"
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </div>
                    </Link>

                    {docWaUrl && (
                      <a
                        href={docWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5b7a12] hover:underline px-1"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>WhatsApp Appointment</span>
                      </a>
                    )}
                  </StaggerCard>
                );
              })}
            </StaggerContainer>
          )}
        </section>
      </div>
    </PublicShell>
  );
}

export default function DoctorsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f5f5f5]" />}>
      <DoctorsContent />
    </Suspense>
  );
}
