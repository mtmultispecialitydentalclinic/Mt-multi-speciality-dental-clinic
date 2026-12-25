import React, { Suspense } from "react";
import type { Metadata } from "next";
import { getPublicSiteData } from "@/lib/queries";
import { PublicShell } from "@/components/layout/PublicShell";
import { HomepageRenderer } from "@/components/home/HomepageRenderer";
import { CLINIC_ID, getValidExternalUrls, SITE_URL, toAbsoluteUrl } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getPublicSiteData();
  const logoImage = toAbsoluteUrl(settings.logo_url);
  return {
    title: settings.seo_title,
    description: settings.seo_description,
    alternates: {
      canonical: "/",
    },
    openGraph: {
      title: settings.seo_title,
      description: settings.seo_description,
      url: "/",
      type: "website",
      images: logoImage ? [logoImage] : undefined,
    },
  };
}

async function HomeContent() {
  const { settings, navigation, sections, doctors, treatments, testimonials, gallery, whatsapp } =
    await getPublicSiteData();

  const trimmedAddress = settings.address?.trim() || "";
  const addressHasLocality =
    /wandoor|679328/i.test(trimmedAddress);
  const schemaAddress = trimmedAddress
    ? addressHasLocality
      ? trimmedAddress
      : {
          "@type": "PostalAddress",
          streetAddress: trimmedAddress,
          addressLocality: "Wandoor",
          addressRegion: "Kerala",
          postalCode: "679328",
          addressCountry: "IN",
        }
    : undefined;
  const sameAs = getValidExternalUrls(Object.values(settings.social_links || {}));
  const introSection = sections.find((s) => s.section_key === "intro");
  const clinicPhoto = toAbsoluteUrl(introSection?.image_url);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "@id": CLINIC_ID,
    name: settings.clinic_name,
    url: SITE_URL,
    description: settings.seo_description,
    logo: toAbsoluteUrl(settings.logo_url),
    image: clinicPhoto,
    telephone: settings.primary_phone || undefined,
    email: settings.email || undefined,
    hasMap: toAbsoluteUrl(settings.google_maps_url),
    address: schemaAddress,
    sameAs: sameAs.length > 0 ? sameAs : undefined,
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
