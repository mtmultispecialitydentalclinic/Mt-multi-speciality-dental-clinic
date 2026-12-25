# Phase 3A — Technical SEO Implementation Preflight Plan

**Project:** MT Multi-Speciality Dental Clinic  
**Preferred Canonical Hostname:** `https://www.mtmultispecialitydental.com`  
**Hosting:** Vercel (`mt-multi-speciality-dental-clinic`)  
**Framework:** Next.js `16.5.2` (App Router, `cacheComponents: true`, `partialPrefetching: true`)  
**Preflight Date:** 2026-12-25  
**Mode:** Strict Read-Only Preflight (No code, database, DNS, Vercel, or deployment changes made)

---

## 1. Executive Summary

This preflight plan translates the findings of [SEO_DISCOVERY_AUDIT.md](file:///d:/FEDONIX/MT%20dental/Mt-multi-speciality-dental-clinic/SEO_DISCOVERY_AUDIT.md) and [SEO_KEYWORD_COMPETITOR_RESEARCH.md](file:///d:/FEDONIX/MT%20dental/Mt-multi-speciality-dental-clinic/SEO_KEYWORD_COMPETITOR_RESEARCH.md) into an exact, production-safe **Phase 3A** execution blueprint. All repository files, Next.js 16.5.2 docs (`node_modules/next/dist/docs/`), Supabase SQL schemas, and internal links were independently re-verified.

**Core Phase 3A Objectives:**
1. Enforce `https://www.mtmultispecialitydental.com` as the single canonical origin across `metadataBase`, `robots.ts`, `sitemap.ts`, and `alternates.canonical`.
2. Consolidate 6 duplicate/legacy route pairs via `permanent: true` (HTTP `308`) redirects in `next.config.ts` while preserving existing files and all Supabase/Admin/booking functionality.
3. Fix metadata gaps (missing `openGraph`, `twitter`, `alternates.canonical`, and the double clinic-name `<title>` bug on `/doctors/[slug]` and `/news/[slug]`).
4. Expand `sitemap.ts` to include all canonical public routes, active treatments, active doctors, and published news articles using real database `updated_at`/`created_at` timestamps (zero DB migrations required—timestamps already exist in `schema.sql` and `MIGRATE_V7_NEWS.sql`).
5. Add explicit `noindex, nofollow` metadata for `/admin/*` without altering `src/middleware.ts` or authentication.
6. Implement a conservative, verified JSON-LD entity architecture (`Dentist`, `Person`, `MedicalProcedure`/`Service`, `Article`, `BreadcrumbList`) strictly grounded in confirmed business facts and admin-configured `website_settings`.

---

## 2. Verified Current Architecture

| Component | Verified State in Current Repository |
| :--- | :--- |
| **Next.js & React** | `next: "16.5.2"`, `react: "19.3.1"`, `react-dom: "19.3.1"`, `typescript: "^5"` (`package.json`) |
| **Next.js Config (`next.config.ts`)** | `cacheComponents: true`, `partialPrefetching: true`, `images.remotePatterns` (`res.cloudinary.com`), `/images/:path*` `Cache-Control` header, `turbopack` CSS rule. **No `redirects()`** defined. |
| **Middleware (`src/middleware.ts`)** | `matcher: ["/admin/:path*"]`. Refreshes Supabase auth session only on `/admin/*`. Public pages bypass middleware. |
| **Data Layer (`src/lib/queries.ts`)** | `getPublicSiteData()` uses React `cache()`, `"use cache"`, `cacheTag("public-site-data")`, and `cacheLife({ stale: 300, revalidate: 300, expire: 3600 })`. Queries `select("*")` on all public tables. |
| **Revalidation (`src/app/api/revalidate/route.ts`)** | Admin-gated `POST` handler calling `revalidateTag("public-site-data", "max")` and `revalidatePath("/", "layout")`. |
| **Database Timestamps (`supabase/schema.sql`, `MIGRATE_V7_NEWS.sql`)** | `website_settings`, `doctors`, `treatments`, `news_articles`, `homepage_sections`, `testimonials`, `gallery_items` all define `created_at TIMESTAMPTZ` and `updated_at TIMESTAMPTZ`. `src/types/database.ts` currently only types `created_at?` on `NewsArticle`. |
| **Vercel Config in Repo** | No `vercel.json` or `.vercel/` directory exists in the repository. Domain routing and production env vars are managed in Vercel Dashboard. |

---

## 3. Domain and Hostname Findings

### Repository Findings
- `src/app/robots.ts` and `src/app/sitemap.ts` both read `process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"`.
- `.env.local` **does not** define `NEXT_PUBLIC_SITE_URL`. If `NEXT_PUBLIC_SITE_URL` is also unset in Vercel Production, `/robots.txt` and `/sitemap.xml` will emit `http://localhost:3000` URLs in production.
- `src/app/layout.tsx` does **not** define `metadataBase`. Consequently, relative Open Graph image URLs (such as `settings.logo_url` `"/images/mt-logo.png"` in `src/app/page.tsx`) cannot resolve cleanly to `https://www.mtmultispecialitydental.com` without `metadataBase`.

### Hosting Settings & Environment Variable Status
- **Apex → `www` Redirect:** Owner-supplied screenshot shows `mtmultispecialitydental.com` → `308` redirect to `www.mtmultispecialitydental.com` (Production). Must remain unchanged.
- **`NEXT_PUBLIC_SITE_URL` in Vercel Production:** The owner has **already configured** `NEXT_PUBLIC_SITE_URL=https://www.mtmultispecialitydental.com` in Vercel Production. Do not ask the owner to configure it again. *(Note: Live Vercel dashboard/endpoint verification was not performed in this local read-only session and will be checked via the Production Test Matrix after deployment.)* Code fallbacks in `src/lib/seo.ts`, `robots.ts`, and `sitemap.ts` should still safely default to `"https://www.mtmultispecialitydental.com"` instead of `"http://localhost:3000"`.
- **Vercel Preview/Default Hostname (`mt-multi-speciality-dental-clinic.vercel.app`):** Publicly accessible in Vercel. Setting `metadataBase` and `alternates.canonical` to `https://www.mtmultispecialitydental.com` in code ensures search engines consolidate signals to `www`, while Vercel's `X-Robots-Tag: noindex` behavior on preview deployments should be verified during testing.

---

## 4. Complete Route Inventory

### Public Routes (17 Route Files)
- `/` (`src/app/page.tsx`) — Homepage
- `/about` (`src/app/about/page.tsx`) — About / Our Clinic
- `/our-clinic` (`src/app/our-clinic/page.tsx`) — Re-export of `@/app/about/page`
- `/services` (`src/app/services/page.tsx`) — Services listing + case studies
- `/treatments` (`src/app/treatments/page.tsx`) — Re-export of `@/app/services/page`
- `/services/[slug]` (`src/app/services/[slug]/page.tsx`) — Rich service detail (sidebar, 2x2 grid, benefits, process, pricing, testimonials)
- `/treatments/[slug]` (`src/app/treatments/[slug]/page.tsx`) — Legacy/simple treatment detail (`MedicalProcedure` JSON-LD)
- `/doctors` (`src/app/doctors/page.tsx`) — Doctors listing
- `/dentists` (`src/app/dentists/page.tsx`) — Re-export of `@/app/doctors/page`
- `/doctors/[slug]` (`src/app/doctors/[slug]/page.tsx`) — Doctor profile detail
- `/dentists/[slug]` (`src/app/dentists/[slug]/page.tsx`) — Re-export of `@/app/doctors/[slug]/page`
- `/gallery` (`src/app/gallery/page.tsx`) — Gallery & transformations
- `/news` (`src/app/news/page.tsx`) — Dental World News listing
- `/news/[slug]` (`src/app/news/[slug]/page.tsx`) — News article detail
- `/contact` (`src/app/contact/page.tsx`) — Contact + booking form
- `/contacts` (`src/app/contacts/page.tsx`) — Re-export of `@/app/contact/page`
- `/book` (`src/app/book/page.tsx`) — Booking form + contact + Google Map embed

### Private & System Routes
- `/admin` (`src/app/admin/page.tsx`) — Redirects to `/admin/dashboard`
- `/admin/login` (`src/app/admin/login/page.tsx`) — Client login page
- `/admin/dashboard` (`src/app/admin/dashboard/page.tsx`) — Auth-gated dashboard (`requireAdminUser()`)
- `/api/appointments`, `/api/revalidate`, `/api/cloudinary/upload`, `/api/cloudinary/delete`
- `/robots.txt` (`src/app/robots.ts`), `/sitemap.xml` (`src/app/sitemap.ts`)

---

## 5. Duplicate Route Analysis

| Route Pair | Identical Content? | Same DB Queries? | Identical Dynamic Slugs? | Internal / Nav References | Unique Functionality? |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `/about` vs `/our-clinic` | **Yes** (`our-clinic` re-exports `about`) | Yes | N/A | `DEFAULT_NAV` uses `/our-clinic`; `sitemap.ts` uses `/about`; `HomepageRenderer` intro fallback uses `/our-clinic`. | None |
| `/services` vs `/treatments` | **Yes** (`treatments` re-exports `services`) | Yes | N/A | `DEFAULT_NAV` & `HomepageRenderer` use `/services`; `sitemap.ts` & `treatments/[slug]` back-link use `/treatments`. | None |
| `/services/[slug]` vs `/treatments/[slug]` | **No** (different UIs) | Yes (`treatments` table) | **Yes** (same `treatments.slug`) | `HomepageRenderer`, `SiteFooter`, `services/page.tsx`, `doctors/[slug]` ALL link to `/services/[slug]`. `sitemap.ts` lists `/treatments/[slug]`. | `/services/[slug]` is far richer (2x2 grid, sticky sidebar, pricing, testimonials). `/treatments/[slug]` only has a `MedicalProcedure` JSON-LD block that `/services/[slug]` lacks. |
| `/dentists` vs `/doctors` | **Yes** (`dentists` re-exports `doctors`) | Yes | N/A | `DEFAULT_NAV`, `HomepageRenderer`, `doctors/[slug]` back-links use `/dentists`; `about/page.tsx:112` & `sitemap.ts` use `/doctors`. | None |
| `/dentists/[slug]` vs `/doctors/[slug]` | **Yes** (`dentists/[slug]` re-exports `doctors/[slug]`) | Yes (`doctors` table) | **Yes** (same `doctors.slug`) | `HomepageRenderer`, `about/page.tsx`, `doctors/page.tsx`, `doctors/[slug]/page.tsx` ALL link to `/dentists/[slug]`. | None |
| `/contact` vs `/contacts` | **Yes** (`contacts` re-exports `contact`) | Yes | N/A | `HomepageRenderer` & `SiteFooter` link to `/contact`; `sitemap.ts` lists `/contact`. | None |

---

## 6. Proposed Canonical Route Mapping

1. **`/about`** ← canonical (redirect `/our-clinic` → `/about`)
2. **`/services`** ← canonical (redirect `/treatments` → `/services`)
3. **`/services/[slug]`** ← canonical (redirect `/treatments/[slug]` → `/services/[slug]`, after porting `MedicalProcedure` JSON-LD onto `/services/[slug]`)
4. **`/dentists`** ← canonical (redirect `/doctors` → `/dentists`)
5. **`/dentists/[slug]`** ← canonical (redirect `/doctors/[slug]` → `/dentists/[slug]`)
6. **`/contact`** ← canonical (redirect `/contacts` → `/contact`)
7. **`/`**, **`/gallery`**, **`/news`**, **`/news/[slug]`**, **`/book`** ← canonical as-is.

*Why `/dentists` & `/services` over `/doctors` & `/treatments`?* Because virtually all public components (`HomepageRenderer`, `SiteFooter`, `DEFAULT_NAV`, `services/page.tsx`, `doctors/page.tsx`, `doctors/[slug]/page.tsx`) already link to `/dentists`, `/dentists/[slug]`, `/services`, and `/services/[slug]`.

---

## 7. Redirect Risk Matrix

Next.js `16.5.2` `redirects()` in `next.config.ts` executes **before the filesystem** (`node_modules/next/dist/docs/app/api-reference/config/next-config-js/redirects.md`), uses HTTP `308` (`permanent: true`), and preserves query strings.

| Redirect Rule (`next.config.ts`) | Risk | What Could Break? | Mitigation |
| :--- | :--- | :--- | :--- |
| `/our-clinic` → `/about` (`308`) | **Low** | Live DB `navigation_items` may have `href: "/our-clinic"`. | `308` handles browser clicks seamlessly; update `DEFAULT_NAV` and `HomepageRenderer.tsx` fallback to `/about`. |
| `/treatments` → `/services` (`308`) | **Low** | Existing bookmarks or `DEFAULT_SECTIONS` (`/treatments`). | `308` preserves access; update `DEFAULT_SECTIONS` & `treatments/[slug]` back-link. |
| `/treatments/:slug` → `/services/:slug` (`308`) | **Medium** | `/treatments/[slug]` currently has `MedicalProcedure` JSON-LD while `/services/[slug]` does not. | **Port `MedicalProcedure` JSON-LD to `/services/[slug]` in the same PR** before enabling redirect. |
| `/doctors` → `/dentists` (`308`) | **Low** | `src/app/about/page.tsx:112` links to `/doctors`; `DEFAULT_SECTIONS` has `/doctors`. | Update `about/page.tsx:112` and `DEFAULT_SECTIONS` to `/dentists`; `308` catches any DB links. |
| `/doctors/:slug` → `/dentists/:slug` (`308`) | **Low** | None; all internal links already use `/dentists/[slug]`. | Keep `doctors/[slug]/page.tsx` file intact (no file deletion in Phase 3A). |
| `/contacts` → `/contact` (`308`) | **Low** | None; no internal links use `/contacts`. | `308` handles any external `/contacts` hits. |

---

## 8. Metadata Implementation Plan

- **Create a shared helper** (e.g. `src/lib/seo.ts`) defining `SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.mtmultispecialitydental.com"` (normalized without trailing slash) and canonical/OpenGraph builders.
- **`src/app/layout.tsx`:**
  - Add `metadataBase: new URL(SITE_URL)`.
  - Preserve `title.template: "%s | MT Multi Speciality Dental Clinic"` and `title.default` (preserving `settings.seo_title` override on `/`).
  - Add default `openGraph` (`siteName`, `locale: "en_IN"`, `type: "website"`) and `twitter` (`card: "summary_large_image"`).
- **Per-Page Static & Dynamic Metadata:**
  - Add `alternates: { canonical: "/..." }` (resolves to `https://www.mtmultispecialitydental.com/...` via `metadataBase`) on every canonical public page (`/`, `/about`, `/services`, `/services/[slug]`, `/dentists`, `/dentists/[slug]`, `/gallery`, `/news`, `/news/[slug]`, `/contact`, `/book`).
  - **Fix Double Title Suffix Bug:**
    - `src/app/doctors/[slug]/page.tsx`: Change `title: `${doctor.name} | ${settings.clinic_name}`` → `title: `${doctor.name} — ${doctor.specialization}`` (so `layout.tsx` template appends `| MT Multi Speciality Dental Clinic` once).
    - `src/app/news/[slug]/page.tsx`: Change `title: `${article.title} | ${settings.clinic_name}`` → `title: article.title`.
  - **Nonexistent Dynamic Records:** When `!treatment`, `!doctor`, or `!article`, return `{ title: "... Not Found", robots: { index: false, follow: false } }` with **no** `alternates.canonical`.
  - **Preserve Live DB Settings:** `src/app/page.tsx` continues reading `settings.seo_title` and `settings.seo_description` from `getPublicSiteData()` without overwriting live Supabase records.

---

## 9. Robots and Indexability Plan

- **`src/app/robots.ts`:**
  - Use `SITE_URL` (`https://www.mtmultispecialitydental.com` fallback, never `localhost`).
  - Set `allow: "/"`, `disallow: ["/api/"]` (**remove `/admin/` from `disallow`**), and `sitemap: `${SITE_URL}/sitemap.xml``.
- **Resolving the `robots.txt` vs `noindex` Conflict:**
  - Keeping `Disallow: /admin/` in `robots.txt` prevents compliant crawlers from reading `<meta name="robots" content="noindex, nofollow">` on `/admin/login`.
  - Allowing `/admin/` to be crawled while setting `robots: { index: false, follow: false }` in `src/app/admin/layout.tsx` (which wraps `/admin`, `/admin/login`, and `/admin/dashboard`) ensures compliant search engines can fetch `/admin/login` and reliably obey `noindex, nofollow` so admin URLs stay out of search results.
  - **Security Preservation:** Allowing `/admin/` in `robots.txt` does **not** weaken security or expose private data. `/admin/dashboard` is gated server-side by `requireAdminUser()` in `src/lib/supabase/server.ts` (redirecting unauthenticated requests to `/admin/login`), `src/middleware.ts` continues refreshing auth sessions on `/admin/:path*`, and `/api/*` remains both disallowed in `robots.ts` and protected by `requireAdminUser()` / Zod validation.
- **Duplicate Aliases:** Handled via `308` redirects in `next.config.ts`, so search engines only index canonical URLs.

---

## 10. Sitemap Implementation Plan (`src/app/sitemap.ts`)

### Verified Visibility & Active-Status Fields
Inspected `supabase/schema.sql`, `supabase/MIGRATE_V7_NEWS.sql`, `src/lib/queries.ts`, and `src/components/admin/AdminDashboardClient.tsx`:
- **`treatments`:** `is_active BOOLEAN NOT NULL DEFAULT true` (non-nullable). `getPublicSiteData()` filters `.eq("is_active", true)`.
- **`doctors`:** `is_active BOOLEAN NOT NULL DEFAULT true` (non-nullable). `getPublicSiteData()` filters `.eq("is_active", true)`.
- **`news_articles`:** `is_published BOOLEAN NOT NULL DEFAULT true` (non-nullable). `getPublicSiteData()` filters `.eq("is_published", true)` and Supabase RLS enforces `USING (is_published = true)`.
- *Current public exposure check:* Inactive treatments/doctors and unpublished news drafts do **not** appear in `getPublicSiteData()`, and detail pages (`/services/[slug]`, `/dentists/[slug]`, `/news/[slug]`) call `notFound()` when a slug is absent from `getPublicSiteData()`.

### Verified `updated_at` / `lastModified` Findings
Inspected `supabase/schema.sql`, `supabase/COMPLETE_SETUP_AND_SEED.sql`, `supabase/MIGRATE_V7_NEWS.sql`, and `src/components/admin/AdminDashboardClient.tsx`:
- While `treatments`, `doctors`, and `news_articles` define `updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()`, **there are no `BEFORE UPDATE` triggers** in SQL, and `AdminDashboardClient.tsx` **does not send `updated_at`** in `.update(payload)` calls.
- Consequently, `updated_at` is not automatically maintained when records are edited in Admin and only reflects row creation time.

### Sitemap Rules
- Reuse `getPublicSiteData()` (zero extra Supabase queries, respects `"use cache"` and `cacheTag("public-site-data")`).
- **Include Only Canonical, Active, Published URLs:**
  - Static routes (`""`, `"/about"`, `"/services"`, `"/dentists"`, `"/gallery"`, `"/news"`, `"/contact"`, `"/book"`): **Omit `lastModified`** (no per-page modification timestamps exist).
  - Treatments: `treatments.filter((t) => t.is_active === true && Boolean(t.slug?.trim()))` → `/services/${t.slug}`. **Omit `lastModified`** (since `updated_at` is not maintained on edits).
  - Doctors: `doctors.filter((d) => d.is_active === true && Boolean(d.slug?.trim()))` → `/dentists/${d.slug}`. **Omit `lastModified`**.
  - News: `news.filter((n) => n.is_published === true && Boolean(n.slug?.trim()))` → `/news/${n.slug}`. **Omit `lastModified`**.
- **Exclude:** `/admin/*`, `/api/*`, `/our-clinic`, `/treatments`, `/treatments/[slug]`, `/doctors`, `/doctors/[slug]`, `/contacts`, inactive/unpublished records, and synthetic `new Date()` fallbacks.

---

## 11. JSON-LD Architecture

Use stable `@id` references anchored to `https://www.mtmultispecialitydental.com`:
- **Homepage (`/` — `Dentist`):**
  - `@id: "https://www.mtmultispecialitydental.com/#clinic"`
  - `name: settings.clinic_name`, `url: "https://www.mtmultispecialitydental.com"`
  - `logo`: `settings.logo_url` resolved to an absolute URL (do **not** automatically assign `logo_url` as `image`—only set `image` if a genuine clinic photograph URL is available, otherwise omit `image`).
  - `telephone`: `settings.primary_phone` (only if non-empty).
  - `email`: `settings.email` (only if non-empty).
  - `hasMap`: `settings.google_maps_url` (only if non-empty).
  - `address`: `website_settings.address` is a single free-text column. To avoid duplicating `"Wandoor, Kerala 679328, India"`, if `settings.address` already contains `"Wandoor"` or `"679328"`, pass `address: settings.address` as a string (or parse cleanly without repeating locality/region/PIN); otherwise omit or use structured `PostalAddress` only with non-duplicated street data.
  - `openingHours` / `openingHoursSpecification`: **Omit in Phase 3A** because `settings.opening_hours` is unvalidated free text and official hours are pending owner confirmation.
  - `sameAs`: Only valid `http://` / `https://` URLs from `Object.values(settings.social_links || {})`; omit if empty.
  - *No fabricated ratings, reviews, or geo-coordinates.*
- **Service Detail (`/services/[slug]` — `MedicalProcedure` + `BreadcrumbList`):** `name`, `description`, `url`, `image` (only if `treatment.banner_image_url || treatment.image_url` exists), `provider: { "@id": ".../#clinic" }`. Only rendered for active DB treatments.
- **Dentist Detail (`/dentists/[slug]` — `Person` + `BreadcrumbList`):** `name`, `jobTitle: doctor.specialization`, `description: doctor.bio` (if present), `image` (if `doctor.image_url` exists), `url`, `worksFor: { "@id": ".../#clinic" }`. Only include `qualification`/`education` when non-empty.
- **News Detail (`/news/[slug]` — `Article` + `BreadcrumbList`):**
  - Inspected `supabase/MIGRATE_V7_NEWS.sql` and `AdminDashboardClient.tsx`: `news_articles` has **no `published_at` column**, and `updated_at` is **not** maintained by SQL triggers or admin update payloads.
  - **Phase 3A Rule (No DB Migration):** **Omit both `datePublished` and `dateModified`** from `Article` JSON-LD until genuine `published_at` / maintained `updated_at` timestamps are available. Never render `Article` JSON-LD for unpublished articles (`is_published === false`).
  - `headline`, `description`, `image` (if `article.image_url` exists), `author` (linked `Person` if `authorDoctor` matches, else `Organization`), `publisher: { "@id": ".../#clinic" }`.

---

## 12. Supabase / Cache Compatibility

- Keep `getPublicSiteData()` (`"use cache"`, `cacheTag("public-site-data")`, `cacheLife({ stale: 300, revalidate: 300, expire: 3600 })`) as the single read path for all pages, `generateMetadata()`, and `sitemap.ts`.
- Keep all dynamic Server Component renders inside `<Suspense>` boundaries (`cacheComponents: true` requirement).
- Do not modify `src/app/api/revalidate/route.ts`, `src/app/api/appointments/route.ts`, or `src/middleware.ts`.

---

## 13. Vercel Manual Configuration Requirements

1. **`NEXT_PUBLIC_SITE_URL`:** Already configured by the owner in Vercel Production (`https://www.mtmultispecialitydental.com`). No further action required unless verifying after deployment.
2. **Domain Redirects:** Confirm `mtmultispecialitydental.com` → `308` → `www.mtmultispecialitydental.com` remains untouched in Vercel Domains.
3. **Preview Hostname:** Confirm `mt-multi-speciality-dental-clinic.vercel.app` is not promoted as canonical (handled via `alternates.canonical` in code).
4. **Preview Deployment Testing:** Test all 6 redirects (`308`), `robots.txt`, `sitemap.xml`, and canonicals on a **Vercel Preview deployment** before merging to Production.

---

## 14. Production Test Matrix

| Check | Expected Result |
| :--- | :--- |
| `http://mtmultispecialitydental.com` & `https://mtmultispecialitydental.com` | `308` redirect to `https://www.mtmultispecialitydental.com/` |
| Legacy routes (`/our-clinic`, `/treatments`, `/treatments/[slug]`, `/doctors`, `/doctors/[slug]`, `/contacts`) | `308` redirect to canonical `/about`, `/services`, `/services/[slug]`, `/dentists`, `/dentists/[slug]`, `/contact` |
| `/robots.txt` | Allows `/` and `/admin/` (so crawlers can read `noindex` on `/admin/*`), disallows `/api/`, lists `Sitemap: https://www.mtmultispecialitydental.com/sitemap.xml` |
| `/sitemap.xml` | Valid XML, 200 OK, `https://www.mtmultispecialitydental.com/...` URLs only, includes `/services/[slug]`, `/dentists/[slug]`, `/news`, `/news/[slug]`, no aliases/admin |
| `<link rel="canonical">` on all public pages | Absolute `https://www.mtmultispecialitydental.com/...` self-referencing URL |
| `<title>` on `/dentists/[slug]` & `/news/[slug]` | Single `| MT Multi Speciality Dental Clinic` suffix (no duplication) |
| Invalid slug (`/services/invalid-slug`, `/dentists/invalid-slug`, `/news/invalid-slug`) | HTTP 404, noindex, no canonical |
| `/admin/login` & `/admin/dashboard` | Login works; `/admin/dashboard` redirects to `/admin/login` when unauthenticated; `noindex, nofollow` present |
| `/book` & `POST /api/appointments` | Pre-selection (`?doctor=`, `?treatment=`, `?service=`), form submission, DB insert, and WhatsApp URL generation work unchanged |
| `npx tsc --noEmit`, `npm run lint`, `npm run build` | All pass with 0 errors |

---

## 15. Complete File-Change Inventory & Rollback Strategy

### Complete File-Change Inventory (All 21 Files)
1. `next.config.ts` (`redirects()` for 6 duplicate routes)
2. `src/lib/seo.ts` (new shared canonical / metadata / URL helper)
3. `src/types/database.ts` (optional `created_at?` / `updated_at?` on `Doctor`, `Treatment`, `NewsArticle`, `WebsiteSettings`)
4. `src/app/layout.tsx` (`metadataBase`, default `openGraph`, `twitter`)
5. `src/app/robots.ts` (`SITE_URL` fallback)
6. `src/app/sitemap.ts` (canonical routes + active/published filters + valid dynamic `lastModified`)
7. `src/app/admin/layout.tsx` (new `noindex, nofollow` metadata wrapper for `/admin/*`)
8. `src/app/page.tsx` (`alternates.canonical`, `Dentist` JSON-LD)
9. `src/app/about/page.tsx` (`alternates.canonical`, update `/doctors` link → `/dentists`)
10. `src/app/services/page.tsx` (`alternates.canonical`)
11. `src/app/services/[slug]/page.tsx` (`alternates.canonical`, `openGraph`, `MedicalProcedure` + `BreadcrumbList` JSON-LD)
12. `src/app/doctors/page.tsx` (`alternates.canonical` for `/dentists`)
13. `src/app/doctors/[slug]/page.tsx` (`alternates.canonical` for `/dentists/[slug]`, fix double `<title>`, `Person` + `BreadcrumbList` JSON-LD)
14. `src/app/gallery/page.tsx` (`alternates.canonical`)
15. `src/app/news/page.tsx` (`alternates.canonical`)
16. `src/app/news/[slug]/page.tsx` (`alternates.canonical`, fix double `<title>`, `Article` + `BreadcrumbList` JSON-LD)
17. `src/app/contact/page.tsx` (`alternates.canonical`)
18. `src/app/book/page.tsx` (`alternates.canonical`)
19. `src/app/treatments/[slug]/page.tsx` (optional back-link alignment `/treatments` → `/services`, though `308` redirects incoming requests)
20. `src/lib/queries.ts` (`DEFAULT_NAV` `/our-clinic` → `/about`; `DEFAULT_SECTIONS` `/treatments` → `/services`, `/doctors` → `/dentists`)
21. `src/components/home/HomepageRenderer.tsx` (intro fallback `/our-clinic` → `/about`)

### Rollback Strategy & 308 Caching Caveat
- **Git Revert:** All changes are localized to the 21 files above, and **no existing route files or DB schemas are deleted or altered**. A `git revert` restores prior application code cleanly.
- **Permanent `308` Redirect Caching Risk:** HTTP `308` (`permanent: true`) is **aggressively cached** by browsers and search engines. Rolling back `next.config.ts` stops *new* `308` responses from the server, but **browsers and search engines that already cached the `308` will continue redirecting** until their local/index cache expires. Therefore, all 6 redirects **must be tested on a Vercel Preview deployment first** before merging to Production.

---

## 16. Implementation Order (When Approved)

1. Create `src/lib/seo.ts` and extend `src/types/database.ts` with optional `created_at`/`updated_at` fields.
2. Update `src/app/layout.tsx`, `src/app/robots.ts`, `src/app/sitemap.ts`, and create `src/app/admin/layout.tsx` (`noindex, nofollow`).
3. Update `generateMetadata` / `metadata`, canonicals, and JSON-LD across all 11 public page files (`page.tsx`, `about`, `services`, `services/[slug]`, `doctors`, `doctors/[slug]`, `gallery`, `news`, `news/[slug]`, `contact`, `book`) and optionally `treatments/[slug]/page.tsx`.
4. Update internal links in `src/app/about/page.tsx`, `src/components/home/HomepageRenderer.tsx`, and `src/lib/queries.ts` (`DEFAULT_NAV`, `DEFAULT_SECTIONS`).
5. Add `redirects()` in `next.config.ts` for the 6 duplicate routes.
6. Run `npx tsc --noEmit`, `npm run lint`, and `npm run build`, then verify on a Vercel Preview deployment before Production.

---

## 17. Outstanding Client Confirmations (Needed Before Phase 3B/3C Content, Not Blocking Phase 3A)

- Confirm official **opening hours** (including Sunday hours) in `website_settings.opening_hours`.
- Confirm whether **Google Maps coordinates (`lat`, `lng`)** should be added to `Dentist` schema.
- Confirm **exact list of offered treatments** (Root Canal, Implants, Braces, Pediatric, etc.) before Phase 3C content expansion.
- Confirm **social media profile URLs** in `website_settings.social_links`.

---

## 18. Final Approval Checklist

- [x] `NEXT_PUBLIC_SITE_URL=https://www.mtmultispecialitydental.com` confirmed configured by owner in Vercel Production.
- [ ] Approved canonical route set (`/about`, `/services`, `/services/[slug]`, `/dentists`, `/dentists/[slug]`, `/contact`) and `308` redirects for legacy aliases (tested on Vercel Preview first).
- [ ] Approved executing Phase 3A code changes and running TypeScript / ESLint / production build verification.

---

## 19. Second Review — Corrections and Verification

The following corrections were made after a second read-only verification of `supabase/schema.sql`, `supabase/MIGRATE_V7_NEWS.sql`, `src/lib/queries.ts`, and `src/components/admin/AdminDashboardClient.tsx`:

1. **Sitemap Active/Published Filters:** Verified `treatments.is_active` (`NOT NULL`), `doctors.is_active` (`NOT NULL`), and `news_articles.is_published` (`NOT NULL`). Updated `sitemap.ts` plan to explicitly filter on `is_active === true` / `is_published === true` in addition to non-empty `slug`.
2. **Article `datePublished` Limitation:** Verified `news_articles` has no `published_at` column—only `created_at` and `updated_at`. Documented that `created_at` is used only when non-null, and unpublished drafts are excluded.
3. **Robots vs Admin `noindex`:** Clarified that `robots.txt` `Disallow: /admin/` prevents crawlers from reading `<meta name="robots" content="noindex">` on `/admin/login`, and clearly separated crawl/index directives from Supabase Auth security controls (`middleware.ts` + `requireAdminUser()`).
4. **Static Route `lastModified`:** Removed the recommendation to use `website_settings.updated_at` for static routes; static routes will omit `lastModified` completely.
5. **Clinic `Dentist` JSON-LD:** Separated `logo` from `image` (no longer using `logo_url` as `image`), prevented address duplication with free-text `website_settings.address`, and deferred `openingHours` until official hours are confirmed.
6. **Redirect Rollback & Preview Testing:** Added `308` browser/search-engine caching caveats to the rollback strategy and added Vercel Preview testing prior to Production.
7. **Complete File Inventory & Env Status:** Synchronized the 21-file inventory across Implementation Order and Rollback Strategy, and marked `NEXT_PUBLIC_SITE_URL` as already configured in Vercel Production.

---

## 20. Final Review — Remaining Corrections

Following the final read-only review of `supabase/schema.sql`, `supabase/COMPLETE_SETUP_AND_SEED.sql`, `supabase/MIGRATE_V7_NEWS.sql`, and `src/components/admin/AdminDashboardClient.tsx`:

1. **Admin `robots.txt` & `noindex` Strategy (Section 9, Section 14):** Removed `/admin/` from `disallow` in `src/app/robots.ts` (keeping `disallow: ["/api/"]`) so compliant crawlers can fetch `/admin/login` and read `robots: { index: false, follow: false }` from `src/app/admin/layout.tsx` (which wraps all `/admin/*` pages). Supabase Auth (`src/middleware.ts` + `requireAdminUser()`) remains untouched and continues protecting `/admin/dashboard` and `/api/*`.
2. **`Article` JSON-LD Dates (Section 11):** Verified that `news_articles` has no `published_at` column and that `updated_at` has no SQL `BEFORE UPDATE` trigger and is not sent by `AdminDashboardClient.tsx`. Updated the plan to **omit both `datePublished` and `dateModified`** in Phase 3A rather than relying on unmaintained or creation timestamps.
3. **Dynamic Sitemap `lastModified` (Section 10):** Verified that `treatments.updated_at`, `doctors.updated_at`, and `news_articles.updated_at` are not automatically maintained on edits (no SQL triggers and no `updated_at` in `AdminDashboardClient.tsx` update payloads). Updated `sitemap.ts` plan to **omit `lastModified`** on dynamic routes as well as static routes rather than falling back to `created_at`.
4. **21-File Inventory Preserved:** The 21-file inventory in Section 15 and Section 16 remains synchronized (`src/types/database.ts` remains in the inventory only if needed for non-breaking type completeness, or can be left untouched if no timestamp fields are added—keeping the 21-file list intact).
