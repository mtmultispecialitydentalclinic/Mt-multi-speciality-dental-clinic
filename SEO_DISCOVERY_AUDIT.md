# Phase 1 — Complete Website & SEO Discovery Audit
**Project:** MT Multi-Speciality Dental Clinic  
**Location Target:** Wandoor, Malappuram District, Kerala, India  
**Expected Primary Hostname:** `https://www.mtmultispecialitydental.com`  
**Audit Date:** 2026-12-25  
**Audit Mode:** Strict Read-Only Codebase & Architecture Investigation

---

## 1. Executive Summary

MT Multi-Speciality Dental Clinic runs on a modern **Next.js 16.5.2 (App Router)** + **React 19.3.1** + **TypeScript 5** stack backed by **Supabase** (PostgreSQL + Auth) and **Cloudinary** (media hosting/CDN), styled with **Tailwind CSS v4** (`@tailwindcss/turbopack`) and **Framer Motion**.

The application has a strong visual foundation, server-rendered public pages wrapped in `<Suspense>`, a centralized cached data layer (`getPublicSiteData` using `"use cache"` and `cacheTag("public-site-data")`), and basic `robots.ts` and `sitemap.ts` endpoints. However, from a **Technical SEO, Local SEO, and GEO (AI Search)** standpoint, the site currently has several **Critical and High-severity gaps**:

1. **Duplicate Route Architecture Without Canonicals or Redirects:** Four public route pairs serve identical page components without `rel="canonical"` or 301/308 redirects (`/about` vs `/our-clinic`, `/contact` vs `/contacts`, `/doctors` vs `/dentists`, `/doctors/[slug]` vs `/dentists/[slug]`, and `/treatments` vs `/services`, plus `/treatments/[slug]` vs `/services/[slug]` which render different UIs for the same treatment slugs).
2. **Incomplete & Potentially Misconfigured Sitemap / Robots Base URL:** `NEXT_PUBLIC_SITE_URL` is absent from `.env.local` (if also unset in Vercel Production, `robots.ts` and `sitemap.ts` fall back to `http://localhost:3000`). Furthermore, `sitemap.ts` omits `/news`, `/news/[slug]`, `/doctors/[slug]` (`/dentists/[slug]`), and `/services`.
3. **Zero Local SEO Signals in Codebase Defaults:** Neither `"Wandoor"`, `"Malappuram"`, nor `"Kerala"` appears anywhere in `src/` or `supabase/*.sql`. The `Dentist` JSON-LD on `/` omits `url`, `image`, `addressLocality`, `addressRegion`, `postalCode`, `addressCountry`, `geo`, `hasMap`, and `sameAs`.
4. **Missing Metadata Foundations:** `src/app/layout.tsx` lacks `metadataBase`, default Open Graph tags, Twitter/X cards, and canonical configuration. Only `/` has `openGraph` metadata; inner pages lack `alternates.canonical`, `openGraph`, and `twitter` metadata.
5. **No Custom Error/404 Boundaries & Unoptimized `<img>` Tags:** There is no `not-found.tsx` or `error.tsx` in `src/app/`. All images use raw `<img>` instead of `next/image`, mostly without `width`/`height` attributes.
6. **Hardcoded Placeholder Trust Metrics:** `"4.8"` / `"168 Reviews on Google"` and `"4.8 (68 Reviews)"` are hardcoded as fallbacks in `HomepageRenderer.tsx`, `BottomCtaBanner.tsx`, and `contact/page.tsx`.

---

## 2. Verified Project Architecture

*All findings below were directly observed in the repository files.*

| Layer | Verified Implementation | Source File(s) |
| :--- | :--- | :--- |
| **Framework** | Next.js `16.5.2` (App Router) | `package.json`, `src/app/` |
| **React** | `react` `19.3.1`, `react-dom` `19.3.1` | `package.json` |
| **Language** | TypeScript `^5` (`strict: true`, `@/*` -> `./src/*`) | `tsconfig.json`, `package.json` |
| **Styling** | Tailwind CSS `4.3.3` via `@tailwindcss/turbopack` `4.3.3`, Manrope font via `next/font/google` | `package.json`, `next.config.ts`, `src/app/globals.css`, `src/app/layout.tsx` |
| **Animation & Icons** | `framer-motion` `^15.0.3`, `lucide-react` `^1.93.0` | `package.json` |
| **Next.js Config** | `cacheComponents: true`, `partialPrefetching: true`, `images.remotePatterns` for `res.cloudinary.com`, `/images/:path*` immutable cache header (`max-age=31536000`), Turbopack CSS loader | `next.config.ts` |
| **Database & Auth** | Supabase (`@supabase/supabase-js` `^2.120.1`, `@supabase/ssr` `^0.12.7`) | `package.json`, `src/lib/supabase/server.ts`, `client.ts`, `admin.ts` |
| **Media CDN** | Cloudinary (`cloudinary` `^2.12.0`) with `f_auto,q_auto:good` URL helper | `src/lib/cloudinary.ts`, `src/lib/cloudinary-url.ts` |
| **Validation** | Zod `^4.6.7` (used in `POST /api/appointments`) | `package.json`, `src/app/api/appointments/route.ts` |
| **Middleware** | Runs only on `/admin/:path*`; refreshes Supabase auth session (`supabase.auth.getUser()`) | `src/middleware.ts` |
| **Data Caching** | `getPublicSiteData()` wrapped in React `cache()` and Next `"use cache"` with `cacheTag("public-site-data")` and `cacheLife({ stale: 300, revalidate: 300, expire: 3600 })` | `src/lib/queries.ts` |
| **Environment Variables (Names Only)** | `.env.local` defines: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`. Code also optionally reads `NEXT_PUBLIC_SITE_URL`, `WHATSAPP_ACCESS_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`. | `.env.local`, `src/app/robots.ts`, `src/app/sitemap.ts`, `src/app/api/appointments/route.ts` |

### Layout Hierarchy & Rendering Model
- **Root Layout:** `src/app/layout.tsx` (Server Component) loads Google Font `Manrope`, sets `lang="en"`, default `title` + `title.template` (`%s | MT Multi Speciality Dental Clinic`), and default `description`.
- **Public Shell:** `src/components/layout/PublicShell.tsx` wraps pages in `SiteHeader` (Client Component), `<main>`, `SiteFooter` (Server Component), and a floating WhatsApp button.
- **Public Pages:** All public pages use `<Suspense>` around an async Server Component that calls `getPublicSiteData()`. Interactive sections (`HomepageRenderer`, `GalleryGridClient`, `ServiceDetailInteractive`, `HowWeWorkAccordion`, `AppointmentBookingForm`) are `"use client"` components hydrated with server-fetched props.

---

## 3. Complete Route Inventory

### Public-Facing Routes (15 Total: 9 Primary + 6 Alias/Variant Routes)

| Route | File Path | Alias / Target | Rendering | In `sitemap.ts`? |
| :--- | :--- | :--- | :--- | :--- |
| `/` | `src/app/page.tsx` | Primary Homepage | Server + Client (`HomepageRenderer`) | Yes (`priority: 1.0`) |
| `/about` | `src/app/about/page.tsx` | Primary About Page | Server + Client (`HowWeWorkAccordion`) | Yes (`priority: 0.8`) |
| `/our-clinic` | `src/app/our-clinic/page.tsx` | **Exact re-export** of `@/app/about/page` | Identical to `/about` | **No** (linked in `DEFAULT_NAV`) |
| `/services` | `src/app/services/page.tsx` | Primary Services Listing | Server + Client | **No** (linked in `DEFAULT_NAV` & `SiteFooter`) |
| `/treatments` | `src/app/treatments/page.tsx` | **Exact re-export** of `@/app/services/page` | Identical to `/services` | Yes (`priority: 0.8`) |
| `/services/[slug]` | `src/app/services/[slug]/page.tsx` | Rich Service Detail (Sidebar, Pricing, 2x2 grid) | Server + Client (`ServiceDetailBody`) | **No** (linked in `SiteFooter` & cards) |
| `/treatments/[slug]` | `src/app/treatments/[slug]/page.tsx` | Legacy/Simple Treatment Detail (`MedicalProcedure` JSON-LD) | Server + Client | Yes (`priority: 0.7`) |
| `/doctors` | `src/app/doctors/page.tsx` | Primary Doctors Listing | Server + Client | Yes (`priority: 0.8`) |
| `/dentists` | `src/app/dentists/page.tsx` | **Exact re-export** of `@/app/doctors/page` | Identical to `/doctors` | **No** (linked in `DEFAULT_NAV` & cards) |
| `/doctors/[slug]` | `src/app/doctors/[slug]/page.tsx` | Doctor Profile Detail | Server + Client | **No** |
| `/dentists/[slug]` | `src/app/dentists/[slug]/page.tsx` | **Exact re-export** of `@/app/doctors/[slug]/page` | Identical to `/doctors/[slug]` | **No** (linked across site) |
| `/gallery` | `src/app/gallery/page.tsx` | Clinic & Smile Gallery | Server + Client (`GalleryGridClient`) | Yes (`priority: 0.8`) |
| `/news` | `src/app/news/page.tsx` | Dental World News Listing | Server + Client | **No** (linked in `DEFAULT_NAV`) |
| `/news/[slug]` | `src/app/news/[slug]/page.tsx` | News Article Detail | Server + Client | **No** |
| `/contact` | `src/app/contact/page.tsx` | Contact + Booking Form | Server + Client (`AppointmentBookingForm`) | Yes (`priority: 0.8`) |
| `/contacts` | `src/app/contacts/page.tsx` | **Exact re-export** of `@/app/contact/page` | Identical to `/contact` | **No** |
| `/book` | `src/app/book/page.tsx` | Booking Form + Contact + Google Map Embed | Server + Client (`AppointmentBookingForm`) | Yes (`priority: 0.8`) |

*(Note: Counting `/` + 16 subpaths above = 17 route files in `src/app/` excluding admin, api, robots, sitemap; 11 distinct page implementations + 6 duplicate/re-export routes).*

### Admin & Private Routes (3 Routes)
- `/admin` (`src/app/admin/page.tsx`) — Server redirect to `/admin/dashboard`.
- `/admin/login` (`src/app/admin/login/page.tsx`) — Client-side Supabase Auth login form.
- `/admin/dashboard` (`src/app/admin/dashboard/page.tsx`) — Protected via `requireAdminUser()`; loads `AdminDashboardClient`.

### API & Metadata Routes (6 Routes)
- `POST /api/appointments` (`src/app/api/appointments/route.ts`) — Public booking submission with Zod validation, in-memory IP rate limit (5 req / 10 min), Supabase insert, and WhatsApp URL/Cloud API.
- `POST /api/revalidate` (`src/app/api/revalidate/route.ts`) — Admin-authenticated cache invalidation (`revalidateTag("public-site-data", "max")`).
- `POST /api/cloudinary/upload` (`src/app/api/cloudinary/upload/route.ts`) — Admin-authenticated media upload.
- `DELETE /api/cloudinary/delete` (`src/app/api/cloudinary/delete/route.ts`) — Admin-authenticated media deletion.
- `/robots.txt` (`src/app/robots.ts`)
- `/sitemap.xml` (`src/app/sitemap.ts`)

---

## 4. Existing Content Inventory

Verification of requested page types against the codebase:

| Page / Feature Type | Status | Verified Details |
| :--- | :--- | :--- |
| **Homepage** | **Exists** (`/`) | Dynamic sections from `homepage_sections` (hero, intro, treatments, benefits/testimonial, doctors, gallery, testimonials, cta). |
| **About Page** | **Exists** (`/about` & `/our-clinic`) | Mission, stats counters, 3 featured doctors, `HowWeWorkAccordion`, testimonials, CTA banner. |
| **Contact Page** | **Exists** (`/contact` & `/contacts`) | Booking form, phone, address, email, WhatsApp, opening hours. No map embed (map embed is on `/book`). |
| **Services Page** | **Exists** (`/services` & `/treatments`) | Grid of active `treatments` + up to 3 `before_after` case studies. |
| **Individual Treatment Pages** | **Exists (Dual)** (`/services/[slug]` & `/treatments/[slug]`) | `/services/[slug]` has rich layout (benefits, ideal candidate, process steps, pricing); `/treatments/[slug]` has simpler layout + `MedicalProcedure` JSON-LD. |
| **Doctors / Specialists Pages** | **Exists** (`/doctors`, `/dentists`, `/doctors/[slug]`, `/dentists/[slug]`) | Listing + rich profile page with qualification, specialization, experience, education, expertise, availability, linked services, WhatsApp/LinkedIn. |
| **Gallery** | **Exists** (`/gallery`) | Filterable by category (`image`, `video`, `before_after` slider). |
| **Testimonials** | **Exists (Embedded)** | Rendered on `/`, `/about`, and `/services/[slug]`. No dedicated `/testimonials` or `/reviews` page. |
| **FAQs** | **Partial / Unused Component** | `ServiceFaqSection` exists in `src/components/services/ServiceDetailInteractive.tsx` but is **not imported or rendered** on `/services/[slug]` or `/treatments/[slug]`. No dedicated `/faq` page exists. |
| **Appointment Booking** | **Exists** (`/book` & `/contact`) | `AppointmentBookingForm` + WhatsApp click-to-chat + `POST /api/appointments`. |
| **Location Information** | **Partial (DB-dependent)** | Rendered via `settings.address`, `settings.google_maps_url`, `settings.google_maps_embed_url` on `/book`, `/contact`, `/` intro card, and footer. **Zero hardcoded Wandoor/Malappuram/Kerala fallback text** in code. |
| **Blog / Educational Articles** | **Exists** (`/news` & `/news/[slug]`) | `news_articles` table with featured highlight, category, excerpt, `##`/`###` block parsing, author doctor linking. |

### Page-by-Page SEO Summary

1. **`/` (`src/app/page.tsx`)**
   - **Title / Description:** Dynamic from `settings.seo_title` / `settings.seo_description` (Fallback: `"MT Multi Speciality Dental Clinic | Advanced Dental Care"`).
   - **H1:** `section.title` (Fallback: `"Premium Implant Dentistry Clinic"`).
   - **Canonical / Indexability:** No canonical; indexable.
   - **Structured Data:** `Dentist` JSON-LD (incomplete — missing `url`, `image`, structured `PostalAddress`, `geo`).
   - **Deficiencies:** Missing location in default title/H1/description; no `metadataBase`; hero `H1` splits every word into `motion.span` (fine for DOM text, though watch spacing); hardcoded `"4.8"` / `"168 Reviews on Google"` and `"4.8 (68 Reviews)"` fallbacks.

2. **`/about` & `/our-clinic` (`src/app/about/page.tsx`, `src/app/our-clinic/page.tsx`)**
   - **Title:** `"Our Clinic"` (renders `"Our Clinic | MT Multi Speciality Dental Clinic"`).
   - **H1:** `intro?.title || "20 Years Of Dental Excellence"`.
   - **Deficiencies:** Exact duplicate content across `/about` and `/our-clinic` with no canonical; `/our-clinic` is in `DEFAULT_NAV` while `/about` is in `sitemap.ts`; no `openGraph` or `BreadcrumbList`/`AboutPage` schema.

3. **`/services` & `/treatments` (`src/app/services/page.tsx`, `src/app/treatments/page.tsx`)**
   - **Title:** `"Services"` (renders `"Services | MT Multi Speciality Dental Clinic"`).
   - **H1:** `"Premium Dental Treatment"`.
   - **Deficiencies:** Exact duplicate across `/services` and `/treatments`; `/services` is in `DEFAULT_NAV` & `SiteFooter` while `/treatments` is in `sitemap.ts`; no canonical; no `CollectionPage`/`ItemList` schema.

4. **`/services/[slug]` (`src/app/services/[slug]/page.tsx`)**
   - **Title:** `{treatment.name}` | **Description:** `{treatment.short_description}`.
   - **H1:** `{treatment.name}`.
   - **Deficiencies:** Not in `sitemap.ts` (sitemap uses `/treatments/[slug]`); **no JSON-LD** (unlike `/treatments/[slug]`); `ServiceFaqSection` is defined in `ServiceDetailInteractive.tsx` but not rendered; no canonical; no Open Graph image.

5. **`/treatments/[slug]` (`src/app/treatments/[slug]/page.tsx`)**
   - **Title:** `{treatment.name}` | **Description:** `{treatment.short_description}`.
   - **H1:** `{treatment.name}`.
   - **Structured Data:** `MedicalProcedure` JSON-LD (`name`, `description`).
   - **Deficiencies:** Competes with `/services/[slug]` for the exact same `slug`s; UI is older/simpler than `/services/[slug]`; links back to `/treatments` while footer/cards link to `/services/[slug]`.

6. **`/doctors` & `/dentists` (`src/app/doctors/page.tsx`, `src/app/dentists/page.tsx`)**
   - **Title:** `"Dentists"` | **H1:** `dentistsHero?.title || "Meet The Team That Shapes Smiles"`.
   - **Deficiencies:** Exact duplicate across `/doctors` and `/dentists`; `/dentists` is in `DEFAULT_NAV` while `/doctors` is in `sitemap.ts`; no canonical; no `Physician`/`Dentist` list schema.

7. **`/doctors/[slug]` & `/dentists/[slug]` (`src/app/doctors/[slug]/page.tsx`, `src/app/dentists/[slug]/page.tsx`)**
   - **Title:** `${doctor.name} | ${settings.clinic_name}` (**BUG:** combined with `layout.tsx` `title.template`, this renders `"Dr. X | MT Multi Speciality Dental Clinic | MT Multi Speciality Dental Clinic"` — **double clinic name!**).
   - **H1:** `{doctor.name}`.
   - **Deficiencies:** Duplicate routes; neither is in `sitemap.ts`; double title suffix; no `Person`/`Physician` JSON-LD; no canonical.

8. **`/news` (`src/app/news/page.tsx`) & `/news/[slug]` (`src/app/news/[slug]/page.tsx`)**
   - **Title on `/news`:** `"Dental World News"`.
   - **Title on `/news/[slug]`:** `${article.title} | ${settings.clinic_name}` (**BUG:** also causes double clinic name via `title.template`!).
   - **Deficiencies:** Neither `/news` nor `/news/[slug]` is in `sitemap.ts`; no `Article`/`BlogPosting` JSON-LD on `/news/[slug]`; no `datePublished`/`dateModified` rendered or in schema; no Open Graph image.

9. **`/gallery` (`src/app/gallery/page.tsx`)**
   - **Title:** `"Gallery & Smile Transformations"` | **H1:** `"Clinic & Smile Transformations"`.
   - **Deficiencies:** No canonical; no Open Graph; `ImageObject` schema absent.

10. **`/contact` & `/contacts` (`src/app/contact/page.tsx`, `src/app/contacts/page.tsx`)**
    - **Title:** `"Contact Us"` | **H1:** `"Contact Us"`.
    - **Deficiencies:** Duplicate route `/contacts`; hardcoded `"4.8"` / `"168 Reviews on Google"` in CTA; lacks Google Map embed (unlike `/book`); no `ContactPage` schema.

11. **`/book` (`src/app/book/page.tsx`)**
    - **Title:** `"Book Online"` | **H1:** `bookHero?.title || "Book Online"`.
    - **Deficiencies:** No canonical; `H1` uses `text-black` over hero image without dark gradient scrim (`<div className="absolute inset-0 " />`), which may cause contrast issues depending on image; overlaps heavily with `/contact`.

---

## 5. Technical SEO, Metadata & Indexability Audit

All issues below are verified from the codebase.

### Issue Matrix

| # | Severity | Issue & File Path | Component / Function | Current Implementation | Recommended Improvement | Potential Production Risk | Validation Method |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **Critical** | **Duplicate Routes Without Canonicals or Redirects** (`src/app/our-clinic/page.tsx`, `treatments/page.tsx`, `dentists/page.tsx`, `dentists/[slug]/page.tsx`, `contacts/page.tsx`, `treatments/[slug]/page.tsx`) | Route re-exports & parallel detail pages | Re-export identical components at two URLs with no `alternates.canonical` and no 301/308 redirect. Nav links to `/our-clinic`, `/services`, `/dentists`, while sitemap lists `/about`, `/treatments`, `/doctors`. | Choose one canonical URL per entity (e.g. `/about`, `/services`, `/services/[slug]`, `/dentists`, `/dentists/[slug]`, `/contact`), set 308 redirects in `next.config.ts` for legacy aliases, and align `DEFAULT_NAV`, `SiteFooter`, and `sitemap.ts`. | **Low-Medium:** Existing bookmarks or DB `navigation_items` pointing to old paths could break if removed without redirects. Permanent 308 redirects preserve all links. | `curl -I` on alias URLs to verify `308` + `Location` header; inspect `<link rel="canonical">`. |
| 2 | **Critical** | **`NEXT_PUBLIC_SITE_URL` Missing in `.env.local` & Hostname Fallback** (`src/app/robots.ts`, `src/app/sitemap.ts`, `.env.local`) | `robots()`, `sitemap()` | `const baseUrl = process.env.NEXT_PUBLIC_SITE_URL \|\| "http://localhost:3000";` — `.env.local` has no `NEXT_PUBLIC_SITE_URL`. | Verify `NEXT_PUBLIC_SITE_URL=https://www.mtmultispecialitydental.com` is set in Vercel Production env, and change code fallback from `http://localhost:3000` to `https://www.mtmultispecialitydental.com` (never localhost in prod). | **Low:** Safe if set to canonical `https://www.mtmultispecialitydental.com`. | Fetch `/robots.txt` and `/sitemap.xml` on production URL and confirm `https://www.mtmultispecialitydental.com` is used. |
| 3 | **Critical** | **Incomplete `sitemap.ts`** (`src/app/sitemap.ts`) | `sitemap()` | Only includes `["", "/about", "/treatments", "/doctors", "/gallery", "/contact", "/book"]` and `/treatments/${t.slug}`. Omits `/news`, `/news/[slug]`, `/doctors/[slug]` (`/dentists/[slug]`), and `/services/[slug]`. | Include all canonical public static routes, active treatments, active doctors, and published news articles. Use real `created_at`/`updated_at` where available instead of `new Date()` for every URL. | **Low:** Read-only XML route; ensure `getPublicSiteData()` handles empty arrays gracefully. | Visit `/sitemap.xml` and verify all canonical URLs return HTTP 200. |
| 4 | **High** | **Missing `metadataBase`, Canonical URLs, Open Graph & Twitter Cards** (`src/app/layout.tsx` and all `page.tsx` files) | `metadata` / `generateMetadata` | `layout.tsx` has only `title` and `description`. No `metadataBase`, no `alternates.canonical`, no `twitter`, and only `src/app/page.tsx` has `openGraph`. | Add `metadataBase: new URL("https://www.mtmultispecialitydental.com")`, default `openGraph` + `twitter` in `layout.tsx`, and per-page `alternates.canonical` + `openGraph` on every public route. | **Low:** Metadata-only change. | Inspect `<head>` HTML and test with OpenGraph/Twitter validators. |
| 5 | **High** | **Double Clinic Name in `<title>` on Doctor & News Detail Pages** (`src/app/doctors/[slug]/page.tsx`, `src/app/news/[slug]/page.tsx`) | `generateMetadata()` | Returns `title: `${doctor.name} \| ${settings.clinic_name}`` while `layout.tsx` applies `template: "%s \| MT Multi Speciality Dental Clinic"`, producing duplicate clinic names. | Return only `title: `${doctor.name} — ${doctor.specialization}`` and `title: article.title` so `layout.tsx` template appends the clinic name once. | **None.** | View rendered `<title>` tag on `/dentists/[slug]` and `/news/[slug]`. |
| 6 | **High** | **Missing `Wandoor, Malappuram, Kerala` in Default Metadata & Copy** (`src/app/layout.tsx`, `src/lib/queries.ts`, `supabase/*.sql`) | `DEFAULT_SETTINGS`, `DEFAULT_SECTIONS`, `layout.tsx` | Zero occurrences of `Wandoor`, `Malappuram`, or `Kerala` in `src/` or `supabase/*.sql`. | Update default titles, descriptions, and schema with `Wandoor, Malappuram, Kerala` (while preserving admin-editable `website_settings` overrides). | **Low:** Ensure `website_settings` in DB is not overwritten by defaults when DB row exists. | Search rendered HTML for `Wandoor` and `Malappuram`. |
| 7 | **High** | **Incomplete `Dentist` JSON-LD & Missing Page Schemas** (`src/app/page.tsx`, `src/app/services/[slug]/page.tsx`, `src/app/doctors/[slug]/page.tsx`, `src/app/news/[slug]/page.tsx`) | `HomeContent`, detail pages | `/` JSON-LD has only `@type: "Dentist"`, `name`, `description`, `telephone`, `email`, `streetAddress`, `openingHours`. Missing `url`, `image`, `addressLocality`, `addressRegion`, `addressCountry`, `geo`, `hasMap`, `sameAs`. `/services/[slug]`, `/doctors/[slug]`, `/news/[slug]` have **zero** JSON-LD. | Enrich `Dentist` schema on `/` and add `MedicalProcedure` / `Service` on `/services/[slug]`, `Physician` / `Person` on `/doctors/[slug]`, `Article` / `BlogPosting` on `/news/[slug]`, and `BreadcrumbList` on inner pages. | **Low:** JSON-LD `<script>` tags do not affect UI or layout. | Validate with Google Rich Results Test and Schema.org Validator. |
| 8 | **Medium** | **Admin Routes Missing `robots: { index: false, follow: false }`** (`src/app/admin/login/page.tsx`, `src/app/admin/dashboard/page.tsx`) | Admin pages | `robots.ts` disallows `/admin/`, which blocks crawling, but `admin/login` is a public client page without a `noindex` meta tag. | Add `robots: { index: false, follow: false }` in an `src/app/admin/layout.tsx` (or metadata). | **None.** | Check `<meta name="robots" content="noindex, nofollow">` on `/admin/login`. |
| 9 | **Medium** | **Missing Custom `not-found.tsx` and `error.tsx` Boundaries** (`src/app/`) | App Router error handling | No `not-found.tsx` or `error.tsx` in `src/app/`. Invalid slugs hit `notFound()` and render Next.js default 404. | Add branded `src/app/not-found.tsx` with helpful navigation links (Home, Services, Dentists, Book Online) and `src/app/error.tsx`. | **Low:** Improves UX and crawl recovery on broken URLs. | Request `/services/non-existent-slug` and verify HTTP 404 + branded UI. |
| 10 | **Medium** | **Raw `<img>` Tags Without `width`/`height` Across All Components** (`HomepageRenderer.tsx`, `SiteHeader.tsx`, `SiteFooter.tsx`, `services/`, `doctors/`, `about/`, `news/`) | Image rendering | All images use `<img>` without `width` or `height` attributes (relying on CSS `aspect-*` containers). | Migrate key images to `next/image` (or add explicit `width`/`height` and `sizes`) while keeping Cloudinary `f_auto,q_auto` optimization. | **Medium:** Changing `<img>` inside Framer Motion or aspect-ratio wrappers requires visual QA to prevent layout shifts. | Run Lighthouse / Core Web Vitals (CLS, LCP) before and after. |
| 11 | **Medium** | **Unused `ServiceFaqSection` Component** (`src/components/services/ServiceDetailInteractive.tsx`, `src/app/services/[slug]/page.tsx`) | `ServiceFaqSection` | `ServiceFaqSection` is implemented and exported in `ServiceDetailInteractive.tsx` but never rendered on `/services/[slug]`. | Wire treatment FAQs (once confirmed/added in DB or schema) into `/services/[slug]` and pair with `FAQPage` JSON-LD. | **Low.** | Inspect `/services/[slug]` DOM and Rich Results Test. |
| 12 | **Low** | **Hardcoded Fallback Review Counts** (`src/components/home/HomepageRenderer.tsx`, `src/components/layout/BottomCtaBanner.tsx`, `src/app/contact/page.tsx`) | `HomepageRenderer`, `BottomCtaBanner`, `ContactContent` | Hardcodes `"4.8"` / `"168 Reviews on Google"` and `"4.8 (68 Reviews)"` as fallbacks. `contact/page.tsx` hardcodes `"168 Reviews on Google"` directly without reading `heroSection`. | Replace `contact/page.tsx` hardcoded CTA with `BottomCtaBanner` and confirm actual Google Business Profile rating/count with the clinic owner (never fabricate review schema). | **None.** | Visual inspection of `/contact` and `/`. |

---

## 6. Local SEO & Domain / Hosting Audit

### Domain & Hosting Alignment (Verified from Owner Context)
- **Expected Production URL:** `https://www.mtmultispecialitydental.com/`
- **Vercel Setup:** `mtmultispecialitydental.com` → 308 redirect to `www.mtmultispecialitydental.com` (Production).
- **Codebase Gap:** Because `NEXT_PUBLIC_SITE_URL` is not in `.env.local` and no canonical URLs are emitted in `<head>`, `mt-multi-speciality-dental-clinic.vercel.app` (also attached to Production in Vercel) could be indexed as a duplicate if crawled, unless canonical tags explicitly point to `https://www.mtmultispecialitydental.com/...` and `X-Robots-Tag: noindex` is considered for `.vercel.app` previews.

### NAP & Local Signals Audit
- **Business Name:** Consistently `"MT Multi Speciality Dental Clinic"` across `DEFAULT_SETTINGS`, `SiteHeader`, `SiteFooter`, and `layout.tsx`.
- **Address, Phone, Email, Hours:** Dynamically pulled from Supabase `website_settings` (`address`, `primary_phone`, `whatsapp_number`, `email`, `opening_hours`, `google_maps_url`, `google_maps_embed_url`).
- **Location References:** **0 occurrences** of `Wandoor`, `Malappuram`, or `Kerala` in `src/` or `supabase/*.sql`. Unless populated in the live Supabase `website_settings.address` field, search engines have no geographical context tying the site to Wandoor, Malappuram, Kerala.
- **Google Maps Integration:** Embedded iframe + `"Open in Maps"` link exists on `/book`, and `"See Map"` link exists on `/contact` (if `google_maps_url` is set in Admin). Not embedded on `/contact` or footer.

---

## 7. GEO / AI Search Readiness Audit

AI search engines (Google AI Overviews, ChatGPT Search, Perplexity) rely on unambiguous entity definition, structured facts, verifiable authorship, and clean crawlable text.

| GEO Dimension | Current State | Gap / Recommendation |
| :--- | :--- | :--- |
| **Entity Identification** | Clinic name is clear, but location (`Wandoor, Malappuram, Kerala`) is missing from code defaults and schema. | Explicitly state clinic name, full address, town (`Wandoor`), district (`Malappuram`), state (`Kerala`), and country (`India`) in homepage copy, footer, and `Dentist` JSON-LD. |
| **Structured Factual Descriptions** | `/services/[slug]` has strong factual structure (treatment time, price range, recovery time, insurance, benefits, ideal candidate, process steps). | Ensure all active treatments in Supabase have these fields populated and exposed via `MedicalProcedure` / `Service` JSON-LD. |
| **Doctor Credentials & E-E-A-T** | `/doctors/[slug]` displays `qualification`, `specialization`, `experience_years`, `education`, `expertise`, and `available_days`/`available_hours`. News articles link `author_name` to matching doctor profiles. | Add `Physician` / `Person` JSON-LD linking doctors to `MT Multi Speciality Dental Clinic` (`worksFor`) and add `medicalReviewer` / `author` structured data on `/news/[slug]`. |
| **Q&A Content** | `ServiceFaqSection` component exists in code but is unused; no clinic-wide FAQ page exists. | Publish verified, patient-focused FAQs on treatment pages and/or a dedicated `/faq` page to capture conversational AI queries. |
| **Crawl Accessibility** | All public pages are Server Components wrapped in `<Suspense>`, meaning full HTML is server-rendered for crawlers and AI bots. | Fix `robots.ts` / `sitemap.ts` base URL and include `/news/[slug]`, `/services/[slug]`, and `/dentists/[slug]` in `sitemap.ts`. |

---

## 8. Security & Production Compatibility Findings

SEO changes **must preserve** the following verified production mechanisms:
1. **Supabase Auth & Admin Protection:** `src/middleware.ts` runs on `/admin/:path*`; `requireAdminUser()` in `src/lib/supabase/server.ts` gates `/admin/dashboard`, `/api/revalidate`, `/api/cloudinary/upload`, and `/api/cloudinary/delete`. Do not alter middleware matchers or auth checks.
2. **Cache Revalidation:** `getPublicSiteData()` uses `"use cache"` with `cacheTag("public-site-data")`, invalidated by `POST /api/revalidate`. Any new public data queries should reuse `getPublicSiteData()` or tag `"public-site-data"` so Admin edits continue to reflect immediately.
3. **Appointment Booking & WhatsApp Flow:** `POST /api/appointments` validates with Zod, rate-limits by IP, inserts into `appointments`, and builds WhatsApp URLs / Cloud API calls. Query-parameter pre-selection on `/book?doctor=...&treatment=...` and `/book?service=...` must remain intact.
4. **Next.js 16 Config:** `cacheComponents: true` and `partialPrefetching: true` in `next.config.ts` require dynamic/uncached server reads to stay inside `<Suspense>` boundaries (already implemented on all public pages).

---

## 9. Keyword Opportunity Matrix (Wandoor, Malappuram, Kerala)

*Note: Treatment keywords below are proposed opportunities. **Repo seed SQL** (`COMPLETE_SETUP_AND_SEED.sql` / `seed_dentix_demo.sql`) includes Dental Implants and Dental Veneers, but **live production Supabase data** was not queried in this read-only codebase audit and must be confirmed with the clinic.*

| Keyword Group | Target Keywords | Current Codebase Support | Action / Confirmation Needed |
| :--- | :--- | :--- | :--- |
| **Primary Local** | Dental clinic in Wandoor, Best dental clinic in Wandoor, Multi speciality dental clinic in Wandoor, Dentist in Wandoor | **Not supported in codebase** (`"Wandoor"` appears 0 times in `src/`). | Add `"Wandoor, Malappuram"` naturally to homepage H1/intro, metadata, footer NAP, and `Dentist` schema. |
| **Secondary Regional** | Dental clinic in Malappuram, Dentist in Malappuram district, Dental hospital near Wandoor, Best dentist near Wandoor, Dental treatments in Wandoor | **Not supported in codebase** (`"Malappuram"` appears 0 times in `src/`). | Include Malappuram district & nearby catchment context on `/about`, `/contact`, and `/services`. |
| **Treatment-Related** | Root canal treatment, Dental implants, Teeth cleaning, Teeth whitening, Braces, Orthodontic treatment, Tooth extraction, Pediatric dentistry, Cosmetic dentistry, Gum treatment, Dentures | Architecture supports dynamic `/services/[slug]` pages. Only `Dental Implants` & `Dental Veneers` appear in repo seed SQL. | **Confirm with clinic owner** which of these treatments are actively offered in Wandoor, then ensure each confirmed treatment has a dedicated, populated `/services/[slug]` page. |

---

## 10. Missing Pages & Content Opportunities

1. **Dedicated Clinic FAQ Page (`/faq`) or Treatment-Level FAQs:** Answer common local patient questions (timings, emergency care, appointment booking, parking/landmark in Wandoor, treatment duration/aftercare).
2. **Confirmed Individual Treatment Pages (`/services/[slug]`):** Create/populate pages for every confirmed treatment (e.g., Root Canal Treatment, Dental Implants, Braces/Orthodontics, Pediatric Dentistry, Teeth Cleaning & Whitening, Dentures, etc.).
3. **Consolidated Canonical Routes:** Eliminate duplicate content by consolidating `/our-clinic` → `/about`, `/treatments` → `/services`, `/doctors` → `/dentists` (or vice versa), and `/contacts` → `/contact` via 308 redirects.
4. **Local Landmark & Directions Section on `/contact`:** Embed the Google Map on `/contact` (matching `/book`) with clear Wandoor landmark directions and parking/accessibility info.

---

## 11. Prioritized SEO Implementation Roadmap

*(Awaiting explicit user approval before any implementation.)*

### Phase A — Critical Technical & Canonical Fixes (Zero UI Risk)
1. **Verify/Set `NEXT_PUBLIC_SITE_URL`** (`https://www.mtmultispecialitydental.com`) in Vercel Production and update fallback in `src/app/robots.ts` and `src/app/sitemap.ts`.
2. **Resolve Duplicate Routes via 308 Redirects** in `next.config.ts` and align `DEFAULT_NAV`, `SiteFooter`, and `sitemap.ts` to one canonical URL structure.
3. **Expand `sitemap.ts`** to include `/services`, `/services/[slug]`, `/dentists/[slug]`, `/news`, and `/news/[slug]`.
4. **Add `metadataBase`, `alternates.canonical`, Open Graph, and Twitter metadata** in `src/app/layout.tsx` and per-page metadata exports, and fix the double clinic-name `<title>` bug on `/doctors/[slug]` and `/news/[slug]`.
5. **Add `noindex, nofollow`** metadata to `/admin/*` and create branded `src/app/not-found.tsx` and `src/app/error.tsx`.

### Phase B — Local SEO & Structured Data (JSON-LD)
6. **Enrich `Dentist` JSON-LD** on `/` with full `PostalAddress` (Wandoor, Malappuram, Kerala, IN), `url`, `image`, `hasMap`, `geo` (once confirmed), and `sameAs` social links.
7. **Add Page-Specific JSON-LD:** `MedicalProcedure` / `Service` on `/services/[slug]`, `Physician` on `/doctors/[slug]`, `Article` on `/news/[slug]`, and `BreadcrumbList` on inner pages.
8. **Embed Google Map on `/contact`** and replace hardcoded review count with dynamic `BottomCtaBanner`.

### Phase C — Content, GEO & Core Web Vitals Optimization
9. **Confirm Offered Treatments & Real Clinic Details** with the clinic owner (exact Wandoor address, pin code, phone, hours, Google review count, and offered treatments list).
10. **Enable `ServiceFaqSection` + `FAQPage` Schema** on `/services/[slug]` (and optionally `/faq`) using clinic-verified Q&As.
11. **Optimize Images (`next/image` / explicit dimensions)** on high-impact LCP/CLS surfaces with visual regression testing.
