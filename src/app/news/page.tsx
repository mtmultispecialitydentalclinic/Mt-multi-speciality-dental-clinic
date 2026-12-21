import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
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
import { ArrowUpRight, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Dental World News",
  description: "Dental articles, clinical insights, and patient guides from our specialists.",
};

async function NewsContent() {
  const { settings, navigation, sections, doctors, treatments, news, whatsapp } =
    await getPublicSiteData();
  const ctaSection = sections.find((s) => s.section_key === "cta");
  const heroSection = sections.find((s) => s.section_key === "hero");
  const heroJson = (heroSection?.content_json || {}) as {
    review_rating?: string;
    review_count?: string;
  };

  const featured = news.find((n) => n.is_featured) || news[0] || null;
  const restArticles = featured ? news.filter((n) => n.id !== featured.id) : [];

  const findAuthorDoctor = (authorName: string | null) => {
    if (!authorName) return null;
    const lower = authorName.toLowerCase();
    return doctors.find((d) => lower.includes(d.name.toLowerCase())) || null;
  };

  return (
    <PublicShell
      settings={settings}
      navigation={navigation}
      treatments={treatments}
      doctors={doctors}
      whatsapp={whatsapp}
    >
      <div className="flex flex-col w-full px-3 gap-3 pb-3 pt-2 bg-[#f5f5f5]">
        <div className="rounded-[24px] bg-white p-6 sm:p-10 lg:p-14 space-y-12">
          {/* Page Heading: Left-aligned on desktop, centered on mobile (matching Dentix /blog) */}
          <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-semibold tracking-[-0.04em] text-[#181C12] text-center sm:text-left">
            Dental World News
          </h1>

          {news.length === 0 ? (
            <div className="rounded-[24px] bg-[#f5f5f5] border border-dashed border-[#e5e7eb] p-14 text-center">
              <p className="font-semibold text-[#181C12]">No news articles added yet</p>
              <p className="text-sm text-[#52525b] mt-1">
                Add articles in Admin → News to publish them here.
              </p>
            </div>
          ) : (
            <div className="space-y-14">
              {/* Featured Post ("Monthly Highlight") */}
              {featured && (
                <RevealBlock>
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <Link
                      href={`/news/${featured.slug}`}
                      className="lg:col-span-7 group relative rounded-[20px] overflow-hidden aspect-[16/10] bg-[#f5f5f5] block"
                    >
                      {featured.image_url && (
                        <img
                          src={getOptimizedCloudinaryUrl(featured.image_url, { width: 1200 })}
                          alt={featured.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      )}
                      <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md text-white text-xs font-medium">
                        {featured.category}
                      </span>
                    </Link>

                    <div className="lg:col-span-5 space-y-4">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4FBE3] text-[#4A5E00] text-xs font-semibold">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Monthly Highlight</span>
                      </span>

                      <Link href={`/news/${featured.slug}`} className="block group">
                        <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#181C12] group-hover:text-[#4A5E00] transition-colors">
                          {featured.title}
                        </h2>
                      </Link>

                      {featured.excerpt && (
                        <p className="text-sm sm:text-base text-[#52525b] leading-relaxed line-clamp-3">
                          {featured.excerpt}
                        </p>
                      )}

                      {(featured.author_name || featured.read_time) && (
                        <div className="flex items-center gap-3 pt-1">
                          {(() => {
                            const doc = findAuthorDoctor(featured.author_name);
                            return doc?.image_url ? (
                              <img
                                src={getOptimizedCloudinaryUrl(doc.image_url, { width: 96 })}
                                alt={doc.name}
                                className="w-8 h-8 rounded-full object-cover object-top border border-[#e5e7eb]"
                              />
                            ) : (
                              <span className="w-8 h-8 rounded-full bg-[#eef4e2] text-[#4A5E00] text-xs font-bold flex items-center justify-center shrink-0">
                                {(featured.author_name || settings.clinic_name).charAt(0)}
                              </span>
                            );
                          })()}
                          <div className="text-xs sm:text-sm text-[#52525b] flex items-center gap-2">
                            {featured.author_name && (
                              <span className="font-semibold text-[#181C12]">
                                {featured.author_name}
                              </span>
                            )}
                            {featured.author_name && featured.read_time && <span>·</span>}
                            {featured.read_time && <span>{featured.read_time}</span>}
                          </div>
                        </div>
                      )}

                      <div className="pt-2">
                        <DentixButton
                          href={`/news/${featured.slug}`}
                          variant="white"
                          size="md"
                          className="w-full sm:w-auto justify-between"
                        >
                          Read Article
                        </DentixButton>
                      </div>
                    </div>
                  </div>
                </RevealBlock>
              )}

              {/* 2-Column Article Grid */}
              {restArticles.length > 0 && (
                <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {restArticles.map((item) => {
                    const authorDoc = findAuthorDoctor(item.author_name);
                    return (
                      <StaggerCard key={item.id}>
                        <Link href={`/news/${item.slug}`} className="group block space-y-4">
                          <div className="relative rounded-[18px] overflow-hidden aspect-[3/2] bg-[#f5f5f5]">
                            {item.image_url && (
                              <img
                                src={getOptimizedCloudinaryUrl(item.image_url, { width: 900 })}
                                alt={item.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                loading="lazy"
                              />
                            )}
                            <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md text-white text-xs font-medium">
                              {item.category}
                            </span>
                          </div>

                          <div className="space-y-2 px-0.5">
                            <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#181C12] group-hover:text-[#4A5E00] transition-colors">
                              {item.title}
                            </h3>
                            {item.excerpt && (
                              <p className="text-sm text-[#52525b] line-clamp-2 leading-relaxed">
                                {item.excerpt}
                              </p>
                            )}
                          </div>

                          <div className="flex items-center justify-between gap-3 pt-1 px-0.5">
                            <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#52525b]">
                              {authorDoc?.image_url ? (
                                <img
                                  src={getOptimizedCloudinaryUrl(authorDoc.image_url, { width: 96 })}
                                  alt={authorDoc.name}
                                  className="w-7 h-7 rounded-full object-cover object-top border border-[#e5e7eb]"
                                />
                              ) : (
                                <span className="w-7 h-7 rounded-full bg-[#eef4e2] text-[#4A5E00] text-xs font-bold flex items-center justify-center shrink-0">
                                  {(item.author_name || settings.clinic_name).charAt(0)}
                                </span>
                              )}
                              {item.author_name && (
                                <span className="font-semibold text-[#181C12]">
                                  {item.author_name}
                                </span>
                              )}
                              {item.author_name && item.read_time && <span>·</span>}
                              {item.read_time && <span>{item.read_time}</span>}
                            </div>

                            <span className="w-9 h-9 rounded-full border border-[#e5e7eb] flex items-center justify-center text-[#181C12] group-hover:bg-[#C7EF54] group-hover:border-[#C7EF54] transition-colors shrink-0">
                              <ArrowUpRight className="w-4 h-4" />
                            </span>
                          </div>
                        </Link>
                      </StaggerCard>
                    );
                  })}
                </StaggerContainer>
              )}
            </div>
          )}
        </div>

        {/* Compact Rectangular Final CTA */}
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

export default function NewsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f5f5f5]" />}>
      <NewsContent />
    </Suspense>
  );
}
