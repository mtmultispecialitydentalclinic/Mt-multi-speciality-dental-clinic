import React, { Suspense } from "react";
import type { Metadata } from "next";
import { getPublicSiteData } from "@/lib/queries";
import { PublicShell } from "@/components/layout/PublicShell";
import { HomepageRenderer } from "@/components/home/HomepageRenderer";

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getPublicSiteData();
  return {
    title: settings.seo_title,
    description: settings.seo_description,
    openGraph: {
      title: settings.seo_title,
      description: settings.seo_description,
      type: "website",
      images: settings.logo_url ? [settings.logo_url] : undefined,
    },
  };
}

async function HomeContent() {
  const { settings, navigation, sections, doctors, treatments, testimonials, gallery, whatsapp } =
    await getPublicSiteData();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: settings.clinic_name,
    description: settings.seo_description,
    telephone: settings.primary_phone || undefined,
    email: settings.email || undefined,
    address: settings.address
      ? {
          "@type": "PostalAddress",
          streetAddress: settings.address,
        }
      : undefined,
    openingHours: settings.opening_hours || undefined,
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomepageRenderer
        settings={settings}
        sections={sections}
        doctors={doctors}
        treatments={treatments}
        testimonials={testimonials}
        gallery={gallery}
        whatsapp={whatsapp}
      />
    </PublicShell>
  );
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white text-[#5C6570] text-sm">
          Loading clinic experience...
        </div>
      }
    >
      <HomeContent />
    </Suspense>
  );
}
