import React, { Suspense } from "react";
import type { Metadata } from "next";
import { getPublicSiteData } from "@/lib/queries";
import { PublicShell } from "@/components/layout/PublicShell";
import { RevealBlock } from "@/components/ui/MotionPrimitives";
import { GalleryGridClient } from "@/components/gallery/GalleryGridClient";

export const metadata: Metadata = {
  title: "Gallery & Smile Transformations",
  description:
    "Explore clinic photography, treatment videos, and smile transformations at MT Multi-Speciality Dental Clinic in Wandoor, Kerala.",
  alternates: {
    canonical: "/gallery",
  },
  openGraph: {
    title: "Gallery & Smile Transformations",
    description:
      "Explore clinic photography, treatment videos, and smile transformations at MT Multi-Speciality Dental Clinic in Wandoor, Kerala.",
    url: "/gallery",
  },
};

async function GalleryContent() {
  const { settings, navigation, doctors, treatments, gallery, whatsapp } =
    await getPublicSiteData();

  return (
    <PublicShell
      settings={settings}
      navigation={navigation}
      treatments={treatments}
      doctors={doctors}
      whatsapp={whatsapp}
    >
      <section className="py-16 sm:py-24 bg-[#F5F6F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <RevealBlock className="max-w-2xl space-y-4">
            <span className="inline-flex px-3.5 py-1.5 rounded-full bg-white border border-[#E5E8EC] text-xs font-semibold text-[#5A8F00]">
              Gallery & Media
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#1F2428]">
              Clinic &{" "}
              <span className="text-[#4D7C0F]">
                Smile Transformations
              </span>
            </h1>
            <p className="text-base sm:text-lg text-[#5C6570]">
              Browse our clinic environment, treatment videos, and real before-and-after results.
            </p>
          </RevealBlock>

          <GalleryGridClient items={gallery} />
        </div>
      </section>
    </PublicShell>
  );
}

export default function GalleryPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F5F6F7]" />}>
      <GalleryContent />
    </Suspense>
  );
}
