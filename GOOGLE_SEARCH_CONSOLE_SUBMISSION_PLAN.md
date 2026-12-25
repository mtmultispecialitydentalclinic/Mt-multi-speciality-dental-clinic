# Google Search Console Submission Plan — MT Multi-Speciality Dental Clinic

**Canonical Property (URL-prefix):** `https://www.mtmultispecialitydental.com/`  
**Sitemap URL:** `https://www.mtmultispecialitydental.com/sitemap.xml`  
**Robots URL:** `https://www.mtmultispecialitydental.com/robots.txt`  
**Prepared Date:** 2026-12-25

> [!NOTE]
> Submitting a sitemap or clicking **Request Indexing** in Google Search Console only queues URLs for crawling and evaluation. It does **not** mean indexing has already occurred or is guaranteed.

---

## 1. Property & Crawl Configuration

- **Recommended Search Console Property:** `https://www.mtmultispecialitydental.com/` (or Domain property `sc-domain:mtmultispecialitydental.com` if DNS-verified, while keeping all canonical URLs on `https://www.mtmultispecialitydental.com`).
- **Sitemap:** `https://www.mtmultispecialitydental.com/sitemap.xml` (22 canonical URLs, zero `localhost` URLs).
- **Robots:** `https://www.mtmultispecialitydental.com/robots.txt` (`Allow: /`, `Disallow: /api/`, `/admin/` crawlable so `noindex, nofollow` is respected).

---

## 2. All Eligible Canonical URLs (From Live `/sitemap.xml`)

### Priority 1 — Core Clinic & Local Conversion Pages
1. `https://www.mtmultispecialitydental.com` (Homepage)
2. `https://www.mtmultispecialitydental.com/about` (About)
3. `https://www.mtmultispecialitydental.com/services` (Services listing)
4. `https://www.mtmultispecialitydental.com/dentists` (Dentists listing)
5. `https://www.mtmultispecialitydental.com/contact` (Contact)

### Priority 2 — Active Service Detail Pages
6. `https://www.mtmultispecialitydental.com/services/dental-implants`
7. `https://www.mtmultispecialitydental.com/services/dental-veneers`
8. `https://www.mtmultispecialitydental.com/services/dental-prosthetics`
9. `https://www.mtmultispecialitydental.com/services/dental-treatment`
10. `https://www.mtmultispecialitydental.com/services/teeth-whitening`
11. `https://www.mtmultispecialitydental.com/services/dental-hygiene`

### Priority 3 — Active Dentist Profiles
12. `https://www.mtmultispecialitydental.com/dentists/dr-sahel-cherur`
13. `https://www.mtmultispecialitydental.com/dentists/dr-emily-carter`
14. `https://www.mtmultispecialitydental.com/dentists/dr-james-mitchell`
15. `https://www.mtmultispecialitydental.com/dentists/dr-govind-hari`
16. `https://www.mtmultispecialitydental.com/dentists/dr-lauren-parker`

### Priority 4 — News Listing & Published Articles
17. `https://www.mtmultispecialitydental.com/news`
18. `https://www.mtmultispecialitydental.com/news/clear-aligner-workflows-explained`
19. `https://www.mtmultispecialitydental.com/news/digital-impressions-vs-traditional-impressions`
20. `https://www.mtmultispecialitydental.com/news/a-practical-guide-to-scanning-for-crowns`

### Priority 5 — Gallery & Online Booking
21. `https://www.mtmultispecialitydental.com/gallery`
22. `https://www.mtmultispecialitydental.com/book`

---

## 3. Manual Search Console Checklist (Owner Execution)

1. **Verify / Select Property:** Open Google Search Console and select `https://www.mtmultispecialitydental.com/` (verify ownership if not already verified).
2. **Submit Sitemap:**
   - Go to **Indexing → Sitemaps**.
   - Enter `sitemap.xml` (full URL: `https://www.mtmultispecialitydental.com/sitemap.xml`) and click **Submit**.
   - Confirm status shows **Success** and `22` discovered URLs (if fewer or errors appear, inspect the sitemap error details).
3. **Inspect & Live-Test Priority URLs:**
   - Use the **URL Inspection** bar for Priority 1–5 URLs in the order listed in Section 2.
   - Click **Test Live URL** on each key page to confirm:
     - `URL is available to Google`
     - User-declared canonical matches Google-selected canonical (`https://www.mtmultispecialitydental.com/...`)
     - Page is mobile-usable and structured data (`Dentist`, `MedicalProcedure`, `Person`, `Article`, `BreadcrumbList`) parses without errors.
4. **Request Indexing (Eligible Pages Only):**
   - Click **Request Indexing** for Priority 1 pages and key service/dentist pages (respecting Google Search Console's daily quota).
5. **Monitor Post-Submission Reports:**
   - Review **Indexing → Pages** after 3–7 days for any `Excluded`, `Crawled - currently not indexed`, `Duplicate without user-selected canonical`, or `Soft 404` items.
   - Review **Enhancements / Rich Results** if any structured data warnings appear.

---

## 4. URLs That Must NOT Be Submitted

Do **not** request indexing or submit the following URLs:

- **Legacy Redirect URLs (`308 Permanent Redirect`):**
  - `https://www.mtmultispecialitydental.com/our-clinic`
  - `https://www.mtmultispecialitydental.com/treatments`
  - `https://www.mtmultispecialitydental.com/treatments/*`
  - `https://www.mtmultispecialitydental.com/doctors`
  - `https://www.mtmultispecialitydental.com/doctors/*`
  - `https://www.mtmultispecialitydental.com/contacts`
- **Admin Pages (`noindex, nofollow`):**
  - `https://www.mtmultispecialitydental.com/admin`
  - `https://www.mtmultispecialitydental.com/admin/login`
  - `https://www.mtmultispecialitydental.com/admin/dashboard`
- **API Routes (Disallowed in `robots.txt`):**
  - `https://www.mtmultispecialitydental.com/api/*`
- **Nonexistent / Invalid Slugs (`404`):**
  - Any URL not returning `200 OK` or not listed in `/sitemap.xml`.
- **Staging / Vercel Subdomain:**
  - `https://mt-multi-speciality-dental-clinic.vercel.app/` (non-canonical; canonicals point to `https://www.mtmultispecialitydental.com`).
