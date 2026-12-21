import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublicSiteData } from "@/lib/queries";
import { PublicShell } from "@/components/layout/PublicShell";
import {
  DentixButton,
  GoogleReviewBadge,
  StaggerCard,
  StaggerContainer,
} from "@/components/ui/MotionPrimitives";
import { getOptimizedCloudinaryUrl } from "@/lib/cloudinary-url";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { news, settings } = await getPublicSiteData();
  const article = news.find((n) => n.slug === slug);
  if (!article) return { title: `Dental World News | ${settings.clinic_name}` };
  return {
    title: `${article.title} | ${settings.clinic_name}`,
    description: article.excerpt || article.title,
  };
}

async function NewsArticleContent({ slug }: { slug: string }) {
  const { settings, navigation, sections, doctors, treatments, news, whatsapp } =
    await getPublicSiteData();

  const article = news.find((n) => n.slug === slug);
  if (!article) notFound();

  const related = news.filter((n) => n.id !== article.id).slice(0, 2);
  const ctaSection = sections.find((s) => s.section_key === "cta");
  const heroSection = sections.find((s) => s.section_key === "hero");
  const heroJson = (heroSection?.content_json || {}) as {
    review_rating?: string;
    review_count?: string;
  };

  const authorDoctor = article.author_name
    ? doctors.find((d) =>
        article.author_name!.toLowerCase().includes(d.name.toLowerCase())
      ) || null
    : null;

  const blocks = (article.content || article.excerpt || "")
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean);

  return (
    <PublicShell
      settings={settings}
      navigation={navigation}
      treatments={treatments}
      doctors={doctors}
      whatsapp={whatsapp}
    >
      <div className="flex flex-col w-full px-3 gap-3 pb-3 pt-2 bg-[#f5f5f5]">
        <article className="rounded-[24px] bg-white p-6 sm:p-10 lg:p-14 space-y-10">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#52525b] hover:text-[#181C12] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Articles</span>
          </Link>

          {/* Centered Header matching Dentix /blog/[slug] */}
          <header className="max-w-3xl mx-auto text-center space-y-4">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#F4FBE3] text-[#4A5E00] text-xs font-semibold">
              {article.category}
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-semibold tracking-[-0.04em] leading-[1.12] text-[#181C12]">
              {article.title}
            </h1>
            {article.excerpt && (
              <p className="text-base sm:text-lg text-[#52525b] leading-relaxed">
                {article.excerpt}
              </p>
            )}
            {(article.author_name || article.read_time) && (
              <div className="flex items-center justify-center gap-2.5 pt-2 text-sm text-[#52525b]">
                {authorDoctor?.image_url ? (
                  <img
                    src={getOptimizedCloudinaryUrl(authorDoctor.image_url, { width: 96 })}
                    alt={authorDoctor.name}
                    className="w-8 h-8 rounded-full object-cover object-top border border-[#e5e7eb]"
                  />
                ) : (
                  <span className="w-8 h-8 rounded-full bg-[#eef4e2] text-[#4A5E00] text-xs font-bold flex items-center justify-center">
                    {(article.author_name || settings.clinic_name).charAt(0)}
                  </span>
                )}
                {article.author_name && (
                  <span className="font-semibold text-[#181C12]">{article.author_name}</span>
                )}
                {article.author_name && article.read_time && <span>·</span>}
                {article.read_time && <span>{article.read_time}</span>}
              </div>
            )}
          </header>

          {/* Hero Cover Image */}
          {article.image_url && (
            <div className="rounded-[20px] overflow-hidden aspect-[16/9] max-h-[540px] w-full bg-[#f5f5f5]">
              <img
                src={getOptimizedCloudinaryUrl(article.image_url, { width: 1600 })}
                alt={article.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* 2-Column Body: Sticky Author Sidebar + Prose */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-2">
            <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
              <div className="rounded-[20px] bg-[#f5f5f5] p-6 space-y-4">
                <div className="flex items-center gap-3">
                  {authorDoctor?.image_url ? (
                    <img
                      src={getOptimizedCloudinaryUrl(authorDoctor.image_url, { width: 120 })}
                      alt={authorDoctor.name}
                      className="w-12 h-12 rounded-full object-cover object-top border border-[#e5e7eb]"
                    />
                  ) : (
                    <span className="w-12 h-12 rounded-full bg-[#C7EF54] text-[#181C12] font-bold flex items-center justify-center">
                      {(article.author_name || settings.clinic_name).charAt(0)}
                    </span>
                  )}
                  <div>
                    <p className="font-semibold text-[#181C12]">
                      {authorDoctor?.name || article.author_name || settings.clinic_name}
                    </p>
                    <p className="text-xs text-[#52525b]">
                      {authorDoctor?.specialization || settings.tagline || "Dental Care Team"}
                    </p>
                  </div>
                </div>
                {authorDoctor?.bio && (
                  <p className="text-xs sm:text-sm text-[#52525b] leading-relaxed line-clamp-3">
                    {authorDoctor.bio}
                  </p>
                )}
                <DentixButton
                  href={authorDoctor ? `/book?doctor=${authorDoctor.id}` : "/book"}
                  variant="olive"
                  size="md"
                  className="w-full justify-between"
                >
                  Book a Consultation
                </DentixButton>
              </div>
            </aside>

            <div className="lg:col-span-8 space-y-5 text-[#27272a] leading-relaxed">
              {blocks.map((block, idx) => {
                if (block.startsWith("## ")) {
                  return (
                    <h2
                      key={idx}
                      className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#181C12] pt-3"
                    >
                      {block.replace(/^##\s+/, "")}
                    </h2>
                  );
                }
                if (block.startsWith("### ")) {
                  return (
                    <h3
                      key={idx}
                      className="text-xl sm:text-2xl font-semibold tracking-tight text-[#181C12] pt-2"
                    >
                      {block.replace(/^###\s+/, "")}
                    </h3>
                  );
                }
                return (
                  <p key={idx} className="text-[16px] sm:text-[17px] leading-[1.75] text-[#3f3f46]">
                    {block}
                  </p>
                );
              })}
            </div>
          </div>
        </article>

        {/* Related Dental Articles */}
        {related.length > 0 && (
          <section className="rounded-[24px] bg-white p-6 sm:p-10 lg:p-14 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f5f5f5] text-xs font-semibold text-[#181C12]">
                  <span className="w-2 h-2 rounded-full bg-[#C7EF54]" />
                  <span>Recommendations</span>
                </span>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#181C12]">
                  Related Dental Articles
                </h2>
              </div>
              <DentixButton href="/news" variant="outline" size="sm">
                All Articles
              </DentixButton>
            </div>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {related.map((item) => (
                <StaggerCard key={item.id}>
                  <Link href={`/news/${item.slug}`} className="group block space-y-3">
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
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <h3 className="text-lg sm:text-xl font-semibold text-[#181C12] group-hover:text-[#4A5E00] transition-colors">
                          {item.title}
                        </h3>
                        {item.excerpt && (
                          <p className="text-sm text-[#52525b] line-clamp-2">{item.excerpt}</p>
                        )}
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#52525b] group-hover:text-[#4A5E00] shrink-0 mt-1" />
                    </div>
                  </Link>
                </StaggerCard>
              ))}
            </StaggerContainer>
          </section>
        )}

        {/* Dynamic Appointment CTA Banner */}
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

export default function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f5f5f5]" />}>
      <NewsArticlePageWrapper params={params} />
    </Suspense>
  );
}

async function NewsArticlePageWrapper({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <NewsArticleContent slug={slug} />;
}
