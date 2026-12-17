import React, { Suspense } from "react";
import type { Metadata } from "next";
import { getPublicSiteData } from "@/lib/queries";
import { PublicShell } from "@/components/layout/PublicShell";
import { BeforeAfterSlider, DentixButton } from "@/components/ui/MotionPrimitives";
import { getOptimizedCloudinaryUrl } from "@/lib/cloudinary-url";
import { ArrowUpRight, Sparkles, Star } from "lucide-react";

export const metadata: Metadata = {
  title: "Dental World News",
  description: "Dental articles, clinic news, and patient smile transformations.",
};

async function NewsContent() {
  const { settings, navigation, sections, doctors, treatments, gallery, whatsapp } =
    await getPublicSiteData();
  const ctaSection = sections.find((s) => s.section_key === "cta");

  const featured = gallery[0] || null;
  const restItems = gallery.slice(1);

  return (
    <PublicShell
      settings={settings}
      navigation={navigation}
      treatments={treatments}
      doctors={doctors}
      whatsapp={whatsapp}
    >
      <div className="flex flex-col w-full px-4 sm:px-6 lg:px-8 max-w-[1380px] mx-auto gap-10 pb-6 pt-8">
        {/* Left-Aligned Page Header on #f5f5f5 Canvas */}
        <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-semibold tracking-[-0.03em] text-[#181C12]">
          Dental World News
        </h1>

        {gallery.length === 0 ? (
          <div className="rounded-[24px] bg-white border border-dashed border-[#e5e7eb] p-14 text-center">
            <p className="font-semibold text-[#181C12]">No news articles or media added yet</p>
            <p className="text-sm text-[#52525b] mt-1">
              Add articles or clinic updates in Admin → News &amp; Case Studies.
            </p>
          </div>
        ) : (
          <div className="space-y-12">
            {/* Featured Top Split Row (~60% image / ~40% text) */}
            {featured && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 relative rounded-[20px] overflow-hidden aspect-[16/10] bg-white">
                  {featured.media_type === "before_after" &&
                  featured.before_image_url &&
                  featured.after_image_url ? (
                    <BeforeAfterSlider
                      beforeUrl={getOptimizedCloudinaryUrl(featured.before_image_url, {
                        width: 1100,
                      })}
                      afterUrl={getOptimizedCloudinaryUrl(featured.after_image_url, {
                        width: 1100,
                      })}
                      title={featured.title}
                    />
                  ) : featured.media_url ? (
                    <img
                      src={getOptimizedCloudinaryUrl(featured.media_url, { width: 1200 })}
                      alt={featured.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <img
                      src="/images/demo/hero.jpg"
                      alt={featured.title}
                      className="w-full h-full object-cover"
                    />
                  )}
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/45 backdrop-blur-md text-white text-xs font-medium">
                    {featured.category}
                  </span>
                </div>

                <div className="lg:col-span-5 space-y-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4FBE3] text-[#4A5E00] text-xs font-semibold">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Monthly Highlight</span>
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#181C12]">
                    {featured.title}
                  </h2>
                  {featured.description && (
                    <p className="text-sm sm:text-base text-[#52525b] leading-relaxed">
                      {featured.description}
                    </p>
                  )}
                  <DentixButton href="/book" variant="white" size="sm">
                    Book Consultation
                  </DentixButton>
                </div>
              </div>
            )}

            {/* 2-Column Borderless Article/Media Grid */}
            {restItems.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {restItems.map((item) => (
                  <article key={item.id} className="group space-y-4">
                    <div className="relative rounded-[18px] overflow-hidden aspect-[3/2] bg-white">
                      {item.media_type === "before_after" &&
                      item.before_image_url &&
                      item.after_image_url ? (
                        <BeforeAfterSlider
                          beforeUrl={getOptimizedCloudinaryUrl(item.before_image_url, {
                            width: 900,
                          })}
                          afterUrl={getOptimizedCloudinaryUrl(item.after_image_url, {
                            width: 900,
                          })}
                          title={item.title}
                        />
                      ) : item.media_type === "video" && item.media_url ? (
                        <video
                          src={item.media_url}
                          controls
                          preload="metadata"
                          className="w-full h-full object-cover"
                        />
                      ) : item.media_url ? (
                        <img
                          src={getOptimizedCloudinaryUrl(item.media_url, { width: 900 })}
                          alt={item.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                      ) : null}
                      <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-black/45 backdrop-blur-md text-white text-xs font-medium">
                        {item.category}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-lg sm:text-xl font-semibold text-[#181C12]">
                          {item.title}
                        </h3>
                        <ArrowUpRight className="w-4 h-4 text-[#52525b] group-hover:text-[#4A5E00] shrink-0 mt-1" />
                      </div>
                      {item.description && (
                        <p className="text-sm text-[#52525b] line-clamp-2">{item.description}</p>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Compact Rectangular Final CTA */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-3 pt-4">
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

export default function NewsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f5f5f5]" />}>
      <NewsContent />
    </Suspense>
  );
}
