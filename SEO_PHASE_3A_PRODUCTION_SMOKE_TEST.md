# MT Dental — Phase 3A Production Smoke Test Report

**Production URL:** `https://www.mtmultispecialitydental.com/`  
**Vercel URL:** `https://mt-multi-speciality-dental-clinic.vercel.app/`  
**Test Date:** 2026-12-25  
**Mode:** Strictly Read-Only Production Smoke Test (no source edits, commits, pushes, merges, deployments, config/env changes, form submissions, or private data access)

---

## Overall Summary

| Area | Result | Notes |
| :--- | :--- | :--- |
| 1. Legacy Redirects (6 routes + query preservation) | **PASS** | All 6 return `HTTP/1.1 308 Permanent Redirect` with exact `Location` and preserved query strings. |
| 2. `/robots.txt` and `/sitemap.xml` | **PASS** | Canonical host `https://www.mtmultispecialitydental.com`, `/api/` disallowed, `/admin/` crawlable, 22 eligible URLs, zero `localhost` URLs. |
| 3. Rendered HTML (9 public routes) | **PASS** | All 9 return `200`, clean `<title>`, exact canonicals, matching Open Graph URLs, and expected JSON-LD on detail pages. |
| 4. Admin Security (`/admin/login`, `/admin/dashboard`) | **PASS** | `noindex, nofollow` present; unauthenticated `/admin/dashboard` triggers Next.js `NEXT_REDIRECT` to `/admin/login` with zero private data exposed. |
| 5. Booking (`/book`) | **PASS** | Loads cleanly (`200`, 0 console errors/warnings); required fields & HTML5 validation verified without submitting. |
| 6. Visual & Content Checks (Mobile `390x844` + Data) | **PASS (Layout) / FLAGGED (Content & Minor UI)** | No horizontal overflow; pre-existing `"0+"` stats, `168` vs `68` review count mismatch, and minor mobile UI overlap/placeholder recorded for owner review. |

---

## 1. Legacy Redirects

Tested on `https://www.mtmultispecialitydental.com` both bare and with `?utm_source=test` via `curl.exe -sI`:

| Source Path | Status | `Location` Header | Query-String Preservation (`?utm_source=test`) | Result |
| :--- | :--- | :--- | :--- | :--- |
| `/our-clinic` | `HTTP/1.1 308 Permanent Redirect` | `/about` | `/about?utm_source=test` | **PASS** |
| `/treatments` | `HTTP/1.1 308 Permanent Redirect` | `/services` | `/services?utm_source=test` | **PASS** |
| `/treatments/dental-implants` | `HTTP/1.1 308 Permanent Redirect` | `/services/dental-implants` | `/services/dental-implants?utm_source=test` | **PASS** |
| `/doctors` | `HTTP/1.1 308 Permanent Redirect` | `/dentists` | `/dentists?utm_source=test` | **PASS** |
| `/doctors/dr-sahel-cherur` | `HTTP/1.1 308 Permanent Redirect` | `/dentists/dr-sahel-cherur` | `/dentists/dr-sahel-cherur?utm_source=test` | **PASS** |
| `/contacts` | `HTTP/1.1 308 Permanent Redirect` | `/contact` | `/contact?utm_source=test` | **PASS** |

---

## 2. `/robots.txt` and `/sitemap.xml`

### `/robots.txt` (`https://www.mtmultispecialitydental.com/robots.txt`) — **PASS**
Observed output:
```text
User-Agent: *
Allow: /
Disallow: /api/

Sitemap: https://www.mtmultispecialitydental.com/sitemap.xml
```
- Canonical host used: `https://www.mtmultispecialitydental.com`
- `/api/` is disallowed; `/admin/` is not disallowed (allowing crawlers to read `noindex, nofollow`).
- Zero `localhost` URLs.

### `/sitemap.xml` (`https://www.mtmultispecialitydental.com/sitemap.xml`) — **PASS**
- **Total URLs:** 22 (all using `https://www.mtmultispecialitydental.com`, zero `localhost` URLs, zero `<lastmod>` tags):
  - **8 static routes:** `/`, `/about`, `/services`, `/dentists`, `/gallery`, `/news`, `/contact`, `/book`
  - **6 service detail routes:** `dental-implants`, `dental-veneers`, `dental-prosthetics`, `dental-treatment`, `teeth-whitening`, `dental-hygiene`
  - **5 dentist detail routes:** `dr-sahel-cherur`, `dr-emily-carter`, `dr-james-mitchell`, `dr-govind-hari`, `dr-lauren-parker`
  - **3 news detail routes:** `clear-aligner-workflows-explained`, `digital-impressions-vs-traditional-impressions`, `a-practical-guide-to-scanning-for-crowns`

---

## 3. Rendered HTML Inspection (9 Public Routes)

Inspected via `curl.exe -s` against `https://www.mtmultispecialitydental.com`:

| Route | HTTP | `<title>` | `<link rel="canonical">` | `robots` | `og:title` / `og:url` | JSON-LD (`@type`) | Result |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `/about` | `200` | `Our Clinic \| MT Multi Speciality Dental Clinic` | `https://www.mtmultispecialitydental.com/about` | None (indexable) | `Our Clinic` / `.../about` | — | **PASS** |
| `/services` | `200` | `Services \| MT Multi Speciality Dental Clinic` | `https://www.mtmultispecialitydental.com/services` | None (indexable) | `Services` / `.../services` | — | **PASS** |
| `/services/dental-implants` | `200` | `Dental Implants \| MT Multi Speciality Dental Clinic` | `https://www.mtmultispecialitydental.com/services/dental-implants` | None (indexable) | `Dental Implants` / `.../services/dental-implants` | `MedicalProcedure`, `BreadcrumbList` | **PASS** |
| `/dentists` | `200` | `Dentists \| MT Multi Speciality Dental Clinic` | `https://www.mtmultispecialitydental.com/dentists` | None (indexable) | `Dentists` / `.../dentists` | — | **PASS** |
| `/dentists/dr-sahel-cherur` | `200` | `Dr. SAHEL CHERUR — Endodontist (Root Canal Specialist) \| MT Multi Speciality Dental Clinic` | `https://www.mtmultispecialitydental.com/dentists/dr-sahel-cherur` | None (indexable) | `Dr. SAHEL CHERUR — Endodontist (Root Canal Specialist)` / `.../dentists/dr-sahel-cherur` | `Person`, `BreadcrumbList` | **PASS** |
| `/news` | `200` | `Dental World News \| MT Multi Speciality Dental Clinic` | `https://www.mtmultispecialitydental.com/news` | None (indexable) | `Dental World News` / `.../news` | — | **PASS** |
| `/news/clear-aligner-workflows-explained` | `200` | `Clear Aligner Workflows Explained: From Scan to Full Delivery \| MT Multi Speciality Dental Clinic` | `https://www.mtmultispecialitydental.com/news/clear-aligner-workflows-explained` | None (indexable) | `Clear Aligner Workflows Explained: From Scan to Full Delivery` / `.../news/clear-aligner-workflows-explained` | `Article` (`Person` author), `BreadcrumbList` | **PASS** |
| `/contact` | `200` | `Contact Us \| MT Multi Speciality Dental Clinic` | `https://www.mtmultispecialitydental.com/contact` | None (indexable) | `Contact Us` / `.../contact` | — | **PASS** |
| `/book` | `200` | `Book Online \| MT Multi Speciality Dental Clinic` | `https://www.mtmultispecialitydental.com/book` | None (indexable) | `Book Online` / `.../book` | — | **PASS** |

---

## 4. Admin Security

| Check | URL | Observed Evidence | Result |
| :--- | :--- | :--- | :--- |
| `/admin/login` robots metadata | `https://www.mtmultispecialitydental.com/admin/login` | `<meta name="robots" content="noindex, nofollow"/>` present in `<head>`. | **PASS** |
| Unauthenticated `/admin/dashboard` redirect | `https://www.mtmultispecialitydental.com/admin/dashboard` | Returns `HTTP/1.1 200 OK` streaming shell with `<meta name="robots" content="noindex, nofollow"/>`, `<meta id="__next-page-redirect" http-equiv="refresh" content="1;url=/admin/login"/>`, and `$RX("B:0","NEXT_REDIRECT;replace;/admin/login;307;")` redirecting to `/admin/login`. No private admin data exposed. | **PASS** |

---

## 5. Booking (`/book`)

Inspected via live browser at `https://www.mtmultispecialitydental.com/book` (form was **not** submitted):

- **Load & Console:** **PASS** — Loads cleanly with `0` console errors and `0` console warnings.
- **Form Heading:** `"Book a Consultation"` | **Submit Button:** `"Confirm & Open WhatsApp"` (enabled).
- **Fields & Client-Side Validation:**
  - `Patient Name *` — `<input>` (`placeholder="Your full name"`), HTML `required` = `true` + UI `*` indicator.
  - `Mobile / WhatsApp Number *` — `<input>` (`placeholder="Enter mobile number"`), HTML `required` = `true` + UI `*` indicator.
  - `Place / Location` — `<input>` (`placeholder="Enter your city or place"`), optional.
  - `Select Treatment(s)` — custom button dropdown (default `"General Consultation (or + add services)"`), optional.
  - `Select Doctor` — custom button dropdown (default `"Any Available Specialist"`), optional.
  - `Preferred Date *` — `<input>` (`placeholder="DD/MM/YYYY or pick date"`) + `"Toggle calendar"` button, HTML `required` = `true` + UI `*` indicator.
  - `Preferred Time *` — custom button dropdown (pre-filled default `"09:30 AM"`), UI `*` indicator.
  - `Additional Message (Optional)` — `<textarea>` (`placeholder="Briefly describe your dental concern or preferred timing..."`), optional.

---

## 6. Visual & Content Checks (Mobile `390x844`, 2x DPR)

### Phase 3A Implementation vs. Pre-Existing Content / UI Issues

#### A. Phase 3A Implementation Checks
- **Mobile Layout (`/` and `/book` at `390x844`):** **PASS** — No horizontal overflow, clipped text, or broken responsive stacking on homepage or `/book`.

#### B. Pre-Existing Content / Data & Minor UI Issues (For Owner Review — Not Modified)
1. **`0+` Years of Experience & Zeroed Clinic Stats:**
   - **Homepage (`/`):** Intro/About section (below hero, next to doctor avatars) displays `"0"` `"+"` `"Years of experience"`.
   - **`/about` page:** Stats row below `"OUR MISSION"` displays `"0+"` `"Years of experience"`, `"0+"` `"Happy patients treated"`, and `"0+"` `"Specialists on team"`.
2. **Inconsistent Google Review Counts (`168` vs `68`):**
   - **Homepage (`/`) Hero rating badge:** `"4.8"` `"168 Reviews on Google"`
   - **Homepage (`/`) First Visit / above `"Expert Dental Treatments"`:** `"4.8 (68 Reviews)"` *(inconsistent with `168`)*
   - **Homepage (`/`) Bottom CTA section:** `"4.8"` `"168 Reviews on Google"`
   - **`/about` & `/book` Bottom CTA sections:** `"4.8"` `"168 Reviews on Google"`
3. **Minor Mobile UI / Settings Notes Observed on `/book` (`390x844`):**
   - The fixed floating WhatsApp button overlaps the right edge of the `Select Treatment(s)` dropdown at the initial scroll position.
   - The Contact Info card below the form displays placeholder text `"Configure email in Admin Settings"` for Email & WhatsApp.

### Screenshots Captured
- Mobile homepage (viewport `390x844`): `C:\Users\USER\.gemini\antigravity\brain\362693c2-0a85-4430-8048-49b8b979d96e\.system_generated\steps\17\media_0.png`
- Mobile homepage (full page `390x844`): `C:\Users\USER\.gemini\antigravity\brain\362693c2-0a85-4430-8048-49b8b979d96e\.system_generated\steps\21\media_0.png`
- Mobile `/book` (full page `390x844`): `C:\Users\USER\.gemini\antigravity\brain\362693c2-0a85-4430-8048-49b8b979d96e\.system_generated\steps\37\media_0.png`
