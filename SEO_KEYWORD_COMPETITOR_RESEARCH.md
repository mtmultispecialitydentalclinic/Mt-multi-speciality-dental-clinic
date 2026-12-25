# Phase 2 — Advanced SEO Keyword Research, Local Competitor Analysis & Search Strategy

**Project:** MT Multi-Speciality Dental Clinic (`MT multispeciality dental clinic`)  
**Website:** `https://www.mtmultispecialitydental.com/`  
**Primary Location:** MKH Building, Angadipoyil, Bus Stand, Wandoor, Malappuram, Kerala 679328, India  
**Google Maps Reference:** `https://maps.app.goo.gl/zRTC32CXYoZx818R8`  
**Phase 1 Reference:** [SEO_DISCOVERY_AUDIT.md](file:///d:/FEDONIX/MT%20dental/Mt-multi-speciality-dental-clinic/SEO_DISCOVERY_AUDIT.md)  
**Research Date:** 2026-12-25  
**Scope:** Research & Strategy Documentation Only (No code, database, DNS, Vercel, or GBP modifications)

---

## 1. Executive Summary

Public search research conducted on **2026-12-25** shows that **MT Multi-Speciality Dental Clinic** currently appears in Wandoor search results primarily through third-party directories (`justdial.com`, `dialndial.com`, `indiamart.com`) rather than its own domain (`mtmultispecialitydental.com`). Meanwhile, direct local competitors in Wandoor—most notably **JMC Dental Clinic** (`jmcdentalclinic.com`) and **Fathima Dental Clinic** (`fathimadent.in`)—already have indexed websites, and strong regional clinics in **Nilambur** (`m32dental.com`), **Pandikkad** (`dcaredentalclinics.com`), and **Malappuram** (`zenithdentalcentre.in`, `midac.in`) compete aggressively on specialist credentials and dedicated treatment pages.

Combined with Phase 1 technical findings (zero `"Wandoor"`/`"Malappuram"`/`"Kerala"` references in codebase defaults, duplicate uncanonicalized routes, incomplete `sitemap.ts`, and missing `NEXT_PUBLIC_SITE_URL`), the clinic's highest-leverage growth path is:
1. **Own Wandoor Local Transactional Searches** (`dental clinic in Wandoor`, `dentist in Wandoor`, `multispeciality dental clinic in Wandoor`) by fixing technical canonicals/metadata and anchoring the homepage, contact page, and `Dentist` JSON-LD to the verified Angadipoyil / Bus Stand, Wandoor address.
2. **Capture High-Intent Treatment Searches in Wandoor** (root canal, dental implants, braces/orthodontics, teeth cleaning/whitening, pediatric/cosmetic care) using dedicated, structured `/services/[slug]` pages—*after* confirming the clinic's exact active treatments.
3. **Build GEO (AI Search) Authority** through verified MDS/BDS doctor profiles, structured factual treatment blocks, clinic-verified FAQs, and clean server-rendered schema.

---

## 2. Business & Geographical Search Context

### Verified Business Identity (Client-Supplied & Publicly Observed)
- **Business Name (Google):** `MT multispeciality dental clinic`
- **Business Name (Website Config):** `MT Multi Speciality Dental Clinic`
- **Address:** MKH Building, Angadipoyil, Bus Stand, Wandoor, Kerala 679328, India
- **District / State / Country / PIN:** Malappuram / Kerala / India / `679328`
- **GBP Category:** Dental clinic
- **Phone:** `062822 26373` (listed as `+91 62822 26373` on `dialndial.com`)
- **Google Maps URL:** `https://maps.app.goo.gl/zRTC32CXYoZx818R8`
- **Point-in-Time Rating (from client screenshot):** 5.0 stars, 54 reviews *(treated as a point-in-time observation only; not hardcoded as permanent schema)*
- **Publicly Listed Hours (`justdial.com` / `dialndial.com`, unverified with owner):** Mon–Sat 9:30 AM – 8:00 PM, Sun 10:00 AM – 5:00 PM *(must be confirmed with clinic owner before publishing on website)*.

### Geographical Catchment Context
Wandoor (`679328`) is a major town in eastern Malappuram district, Kerala, positioned along key road corridors connecting **Nilambur**, **Pandikkad**, **Manjeri**, **Kalikavu**, and **Thiruvali**. Being located near the **Angadipoyil Bus Stand** gives MT Multi-Speciality Dental Clinic strong accessibility for walk-in and commuter patients from Wandoor and surrounding panchayats.

---

## 3. Primary Local Keyword Research (Wandoor)

*Note: Direct Google Keyword Planner / paid SEO tool metrics (exact monthly search volume, KD, CPC) are unavailable in this research environment and are therefore not fabricated.*

| Keyword | Search Intent | Observed SERP Landscape | Realistic Opportunity |
| :--- | :--- | :--- | :--- |
| **Dental clinic in Wandoor** | Local Transactional | Dominated by `justdial.com`, `practo.com`, Google Maps pack, and local clinic sites (`jmcdentalclinic.com`, `fathimadent.in`, `lifecarelaser.in`). | **Very High (P1)** — Core head term; clinic is physically located at Wandoor Bus Stand. |
| **Dentist in Wandoor** | Local Transactional | Directories (`practo.com`, `justdial.com`) + local clinic homepages/doctor pages. | **Very High (P1)** — Strong match for Homepage + `/dentists` + `/dentists/[slug]`. |
| **Best dental clinic in Wandoor** | Commercial Investigation | Listicle/directory results (`justdial.com`, `practo.com`) + established clinics highlighting years of practice & reviews. | **High (P1)** — Supported by real patient reviews, specialist team credentials, and modern equipment. |
| **Multispeciality dental clinic in Wandoor** | Local Transactional / Commercial | Matches clinic's exact brand name (`MT Multi-Speciality Dental Clinic`) and competitors like We Care. | **Very High (P1)** — Exact brand-category match; zero direct competition on exact phrase from strong websites. |
| **Dental hospital in Wandoor** | Local Transactional | Often used interchangeably in Kerala with multi-speciality dental clinics. | **Medium-High (P2)** — Target naturally as secondary copy on `/` and `/about` without misrepresenting clinic vs hospital status. |
| **Dental care in Wandoor** | Local Transactional / Informational | Broad local modifier. | **Medium (P2)** — Incorporate naturally in meta descriptions and intro copy. |

---

## 4. Regional Keyword Research (Malappuram District & "Near Me/Wandoor")

| Keyword | Search Intent | Observed SERP Landscape | Realistic Opportunity |
| :--- | :--- | :--- | :--- |
| **Dental clinic in Malappuram** | Local / Regional Transactional | Highly competitive; dominated by Malappuram town, Kottakkal, Manjeri, and Perinthalmanna clinics (`zenithdentalcentre.in`, `midac.in`, `astondentals.com`, `moulanahospital.com`) + `justdial.com`. | **Low-Medium (P4)** — Harder to rank from Wandoor for Malappuram town queries, but important as geographic entity context (`Wandoor, Malappuram`). |
| **Dentist in Malappuram** | Local / Regional Transactional | Directories (`practo.com`, `justdial.com`) + Malappuram town clinics. | **Low-Medium (P4)** — Support via district-level entity signals rather than expecting immediate #1 pack rankings in Malappuram town. |
| **Best dental clinic in Malappuram** | Commercial Investigation | Multi-branch chains (`midac.in`, `astondentals.com`), `threebestrated.in`, hospital departments. | **Low (P4)** — Long-term brand authority goal. |
| **Dental hospital in Malappuram** | Local Transactional | Dominated by hospital dental departments (`moulanahospital.com`, `maanuhospitals.com`). | **Low (P4)** — Informational/entity context only. |
| **Dental clinic near Wandoor** | Local Transactional | Captures nearby commuters (Thiruvali, Kalikavu, Porur, Pandikkad border). | **High (P1)** — Naturally captured by strong Wandoor + Malappuram + landmark optimization. |
| **Dentist near Wandoor** | Local Transactional | Same as above; overlaps with `/dentists` and `/`. | **High (P1)** — Target via `/` and `/dentists`. |
| **Dental clinic in Malappuram district** | Regional Commercial | Directory & district-wide queries. | **Medium (P3)** — Include `"Malappuram district, Kerala"` in `/about`, footer, and schema. |

---

## 5. Treatment Keyword Opportunities

### Verification Status Against Repository Seed Files
In `supabase/COMPLETE_SETUP_AND_SEED.sql` and `supabase/seed_dentix_demo.sql`, the repository contains demo seed records for:
- `Dental Implants` (`/services/dental-implants`)
- `Dental Veneers` (`/services/dental-veneers`)
- `Dental Prosthetics` (`/services/dental-prosthetics` — crowns, bridges, dentures)
- `Dental Treatment` (`/services/dental-treatment` — fillings, root canals, extractions, emergency)
- `Teeth Whitening` (`/services/teeth-whitening`)
- `Dental Hygiene` (`/services/dental-hygiene` — scaling, cleaning, gum health)

> [!IMPORTANT]
> Demo seed SQLs do **not** confirm live clinical offerings. Every treatment below must be confirmed with the clinic owner before publishing dedicated pages or medical claims.

| Treatment Keyword | Search Intent | Seeded in Repo SQL? | Clinic Confirmation Needed? | Priority |
| :--- | :--- | :--- | :--- | :--- |
| **Dental implants** (+ `in Wandoor`) | Commercial / Local Transactional | Yes (Demo Seed) | **Confirm active offering & implantologist** | **P1** |
| **Root canal treatment** (+ `in Wandoor`) | Urgent / Local Transactional | Bundled under `Dental Treatment` | **Confirm & split into dedicated `/services/root-canal-treatment` page** | **P1** |
| **Dental braces / Orthodontics** (+ `aligners`) | Commercial Investigation | No | **Confirm if orthodontist / aligners offered** | **P1** |
| **Teeth cleaning / Scaling** | Local Transactional | Bundled under `Dental Hygiene` | **Confirm & target via `/services/teeth-cleaning` or `/services/dental-hygiene`** | **P2** |
| **Teeth whitening** | Commercial Investigation | Yes (Demo Seed) | **Confirm active offering** | **P2** |
| **Tooth extraction / Wisdom tooth removal** | Urgent / Local Transactional | Bundled under `Dental Treatment` | **Confirm & consider dedicated or surgical extraction section** | **P2** |
| **Pediatric dentistry** (Kids dentist) | Commercial / Local | No | **Confirm if pedodontist / child care offered** | **P2** |
| **Dentures / Crowns & Bridges** | Commercial Investigation | Bundled under `Dental Prosthetics` | **Confirm prosthodontic offerings** | **P3** |
| **Gum treatment** (Periodontics) | Informational / Transactional | Mentioned in `Dental Hygiene` | **Confirm periodontal services** | **P3** |
| **Cosmetic dentistry / Veneers** | Commercial Investigation | Yes (`Dental Veneers`) | **Confirm active offering** | **P3** |

---

## 6. Nearby Locality Opportunities

| Locality | Approx. Proximity / Context | Observed Competition | Strategic Recommendation |
| :--- | :--- | :--- | :--- |
| **Nilambur** | Major nearby town north-east of Wandoor | **Strong:** `m32dental.com` (full MDS team, microscopic RCT, Zenaura aligners), Sapphire Dental Care, Madari Dental. | **Do NOT create a fake Nilambur location page.** Nilambur has entrenched local clinics; instead, mention Nilambur Road / easy access from Nilambur only if clinically accurate on `/contact` or `/about`. |
| **Pandikkad** | Directly neighboring town south-west of Wandoor | **Moderate:** `dcaredentalclinics.com`, `mariadentalclinic.com`, Modern Dental Speciality Clinic (Pandikkad branch). | **P3 / Supporting:** Mention proximity to Pandikkad in `/contact` directions if patients travel from Pandikkad, without creating doorway pages. |
| **Manjeri** | Larger regional hub west of Wandoor | **High:** `midac.in`, Maanu Memorial Hospital, Carmel Dental Care, Modern Dental, Liberty Dental. | **Do NOT target Manjeri** as a primary location page; focus on Wandoor and immediate catchment (Thiruvali, Kalikavu, Porur, Karuvarakundu). |
| **Thiruvali / Kalikavu / Porur** | Immediate neighboring panchayats around Wandoor | **Low:** Minimal standalone clinic websites; mostly Justdial listings. | **High-value catchment:** Mention naturally in `/about` or `/contact` ("serving patients across Wandoor, Thiruvali, Kalikavu, and surrounding Malappuram areas") **only if confirmed by clinic**. |

---

## 7. Search Intent Classification

| Intent Type | Example Queries | Target Page Type |
| :--- | :--- | :--- |
| **Local Transactional** | `dental clinic in Wandoor`, `dentist near Wandoor`, `MT dental clinic Wandoor` | **Homepage (`/`)**, **Contact (`/contact`)**, **Book (`/book`)** |
| **Commercial Investigation** | `best dental clinic in Wandoor`, `dental implants in Wandoor`, `braces cost in Wandoor`, `root canal specialist Wandoor` | **Services (`/services`)**, **Individual Treatment (`/services/[slug]`)**, **Doctor Profiles (`/dentists/[slug]`)**, **Gallery (`/gallery`)** |
| **Urgent / Emergency Care** | `toothache dentist Wandoor`, `emergency tooth extraction Wandoor`, `dental clinic open Sunday Wandoor` | **Homepage CTA**, **Book (`/book`)**, **Contact (`/contact`)** (highlighting confirmed hours & WhatsApp/phone) |
| **Informational** | `is root canal painful`, `how long do dental implants last`, `when to remove wisdom tooth` | **News / Educational Articles (`/news/[slug]`)**, **Treatment FAQs (`/services/[slug]`)** |
| **Navigational** | `MT multispeciality dental clinic`, `MT dental Wandoor phone number` | **Homepage (`/`)**, **Contact (`/contact`)** |

*Cannibalization Rule:* Never create separate pages for `"dental clinic in Wandoor"` and `"best dental clinic in Wandoor"`, nor separate `/services/[slug]` and `/treatments/[slug]` pages for the same treatment. One canonical URL per intent cluster.

---

## 8. Competitor Analysis

### A. Direct Wandoor Website Competitors (Organic Search + Local Pack)

1. **JMC Dental Clinic & Root Canal Orthodontic Centre**
   - **Website:** `https://www.jmcdentalclinic.com` (observed via search index)
   - **Location:** Valassery Building, Bypass Junction, C H Bypass Road / Kalikavu Road, Wandoor, Kerala
   - **Main Services:** Root canal treatment (single-sitting & laser-assisted), orthodontics (braces), dental implants, teeth whitening, tooth reshaping, pediatric dentistry.
   - **Strengths:** Active, indexed custom domain explicitly targeting Wandoor + core treatment keywords (`root canal`, `orthodontic`, `implants`); clear doctor attribution (e.g., Dr. Safvan Mashoor Khan).
   - **Weaknesses / Opportunities for MT:** Branding centers heavily on RCT/Orthodontics; MT can differentiate with a broader multi-speciality architecture, cleaner Next.js SSR performance, richer structured data (`Dentist` + `MedicalProcedure` + `Physician`), and educational `/news` content.

2. **Fathima Dental Clinic**
   - **Website:** `https://www.fathimadent.in` (observed via search index)
   - **Location:** Valanchery – Nilambur Road, Wandoor, Kerala
   - **Main Services:** Dental implants, root canal treatments, braces, veneers, gum treatments, visiting specialist consultations.
   - **Strengths:** Strong heritage positioning ("Since 1998"), clear working hours (including Sunday hours), multi-branch footprint.
   - **Weaknesses / Opportunities for MT:** MT can compete with modern digital booking (`/book` + WhatsApp), detailed individual specialist profiles (`/dentists/[slug]`), and structured before-and-after case studies (`/gallery`).

3. **Life Care Speciality Dental Clinic & Laser Centre**
   - **Website:** `lifecarelaser.in` (cited in general search summaries; `site:lifecarelaser.in` returned no indexed pages during this check)
   - **Location:** Wandoor, Malappuram
   - **Main Services:** Endodontics, implantology, orthodontics, maxillofacial surgery, laser dental care.
   - **Strengths:** Specialist team positioning and laser technology angle.
   - **Weaknesses / Opportunities for MT:** Weak/unindexed domain visibility gives MT a clear opening to outrank on organic search once `mtmultispecialitydental.com` technical SEO is fixed.

### B. Wandoor Local-Pack / Directory-Only Competitors
- **We Care Multi-Speciality Dental Clinic** (Wandoor — visible on `practo.com` & `justdial.com`; no strong standalone website observed).
- **Cosmo Surge Dental** (Padikkad Road, Wandoor — visible on `justdial.com`).
- **Crown Dental Clinic** & **Ayisha Dental Clinic** (Wandoor — visible on `justdial.com`).
- *Key Takeaway:* Directory-only competitors rely on Justdial/Practo authority. A well-structured, fast, locally-optimized `mtmultispecialitydental.com` can capture both direct organic clicks and strengthen Google Maps entity relevance.

### C. Nearby Regional Benchmarks (Nilambur, Pandikkad, Malappuram)
- **M32 Dental Centre (`m32dental.com`, Nilambur):** Best-in-class regional benchmark. Publishes named MDS specialists (Orthodontist, Endodontist, Pedodontist, Oral Surgeon), equipment differentiators (microscopic RCT, laser, clear aligners), and clear hours.
- **D Care Family Dental Clinic (`dcaredentalclinics.com`, Pandikkad & other Kerala branches):** Strong multi-location family dentistry & MDS panel structure.
- **Zenith Dental Centre (`zenithdentalcentre.in`, Malappuram)** & **MIDAC (`midac.in`, Malappuram / Manjeri):** Strong regional competitors for district-wide queries.

---

## 9. Competitor Content Gap Analysis

Compared against `m32dental.com`, `jmcdentalclinic.com`, and `fathimadent.in`, **MT Multi-Speciality Dental Clinic** currently has the following content gaps (cross-referenced with `SEO_DISCOVERY_AUDIT.md`):

1. **Zero Local Context in Codebase & Metadata:** Competitors explicitly state Wandoor / Nilambur / Malappuram in page titles, headings, and address blocks. MT's codebase has zero mentions of `Wandoor`, `Malappuram`, or `Kerala`.
2. **Treatment Granularity:** MT's demo seed bundles `root canals, fillings, extractions` into a generic `Dental Treatment` page and `crowns, bridges, dentures` into `Dental Prosthetics`. Patients search for specific procedures (`Root Canal Treatment`, `Dental Braces`, `Pediatric Dentistry`).
3. **Unused FAQ Infrastructure:** `ServiceFaqSection` exists in `ServiceDetailInteractive.tsx` but is not rendered. Answering patient questions on treatment pages is a major differentiator for both Google and AI search.
4. **Doctor E-E-A-T & Credentials:** `/dentists/[slug]` has strong fields (`qualification`, `specialization`, `experience_years`, `education`, `expertise`), but lacks `Physician` JSON-LD and consistent local context.
5. **Contact Page Map & Directions:** `/contact` lacks the Google Map embed that `/book` has, and lacks landmark directions ("MKH Building, near Angadipoyil Bus Stand, Wandoor").

---

## 10. Keyword-to-Page Mapping

| Keyword Cluster | Canonical Target Page | Secondary Supporting Pages |
| :--- | :--- | :--- |
| `Dental clinic in Wandoor`, `Best dental clinic in Wandoor`, `Multispeciality dental clinic in Wandoor`, `Dentist in Wandoor`, `Dental clinic near Wandoor` | `/` (Homepage) | `/about`, `/contact` |
| `Our dental team`, `Dentists in Wandoor`, `Dental specialists Wandoor`, `[Doctor Name]` | `/dentists` & `/dentists/[slug]` | `/` (Team section), `/about` |
| `Dental treatments in Wandoor`, `Dental services Wandoor` | `/services` | `/` (Treatments section) |
| `Dental implants in Wandoor`, `Root canal treatment in Wandoor`, `Braces / Orthodontics`, `Teeth cleaning`, `Teeth whitening`, `Pediatric dentistry`, `Dentures`, `Veneers` | `/services/[slug]` (1 dedicated page per confirmed treatment) | `/news/[slug]` (educational guides linking to `/services/[slug]`) |
| `MT dental clinic Wandoor address / phone / hours / map` | `/contact` | Footer across all pages |
| `Book dental appointment Wandoor`, `WhatsApp dental booking Wandoor` | `/book` | CTA buttons site-wide |
| `Dental care tips`, `Root canal aftercare`, `Implant recovery guide` | `/news` & `/news/[slug]` | Internal links to `/services/[slug]` and `/book` |
| `Smile transformations`, `Before and after dental Wandoor` | `/gallery` | `/services` (Case Studies) |

---

## 11. Content Opportunities (Justification & Requirements)

| Recommended Page / Update | Search Intent | Target Keyword Cluster | Required Content | Internal Links From | Owner Confirmation Needed? |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Optimize `/` (Homepage)** | Local Transactional | `Dental clinic in Wandoor`, `Best dental clinic in Wandoor` | Location-anchored H1/subheadline, Wandoor address card, confirmed services, real doctor cards, verified reviews. | Site-wide Header Logo | Confirm H1 wording & real Google review count |
| **Split/Create Confirmed `/services/[slug]` Pages** | Commercial / Urgent | `Root canal treatment Wandoor`, `Dental implants Wandoor`, `Braces Wandoor`, `Pediatric dentistry`, etc. | Benefits, ideal candidate, step-by-step process, recovery/duration, pricing range (or "on consultation"), FAQs, booking CTA. | `/`, `/services`, `SiteFooter`, `/dentists/[slug]`, `/news/[slug]` | **Yes — confirm exact offered treatments** |
| **Optimize `/contact` (Consolidate `/contacts`)** | Navigational / Local | `MT dental clinic Wandoor contact`, `Dental clinic near Wandoor bus stand` | Full NAP (`MKH Building, Angadipoyil, Bus Stand, Wandoor, Kerala 679328`), embedded Google Map, landmark directions, confirmed hours. | `SiteFooter`, `/`, `/about` | Confirm exact opening hours & Sunday availability |
| **Enable Treatment FAQs & Optional `/faq` Page** | Informational / Commercial | `Dental FAQ Wandoor`, treatment-specific Q&As | 4–6 clear, factual Q&As per treatment + clinic visit/booking FAQs. | `/services/[slug]`, `/book`, `SiteFooter` | **Yes — clinic review of medical accuracy** |
| **Educational `/news/[slug]` Articles** | Informational | Patient questions on RCT, implants, braces, child dental care | Plain-language clinical guides authored/reviewed by named clinic doctors, linking to `/services/[slug]` and `/book`. | `/news`, `/services/[slug]` | **Yes — doctor review/authorship** |

---

## 12. Local SEO Opportunities

1. **Consistent NAP Everywhere:** Standardize `MT Multi-Speciality Dental Clinic`, `MKH Building, Angadipoyil, Bus Stand, Wandoor, Kerala 679328, India`, and `062822 26373` across `website_settings`, `SiteFooter`, `/contact`, `/book`, and `Dentist` JSON-LD.
2. **Domain & Canonical Consolidation:** Lock canonicals and `sitemap.ts` to `https://www.mtmultispecialitydental.com/` and 308-redirect duplicate routes (`/our-clinic` → `/about`, `/treatments` → `/services`, `/doctors` → `/dentists`, `/contacts` → `/contact`).
3. **Google Maps Deep Integration:** Embed the verified Google Maps location on both `/book` and `/contact`, and include `hasMap: "https://maps.app.goo.gl/zRTC32CXYoZx818R8"` in `Dentist` JSON-LD.
4. **Hyper-Local Landmark Context:** Reference `"near Angadipoyil Bus Stand, Wandoor"` naturally in `/contact` and `/` intro copy to aid both human visitors and local entity matching.

---

## 13. GEO (Generative Engine Optimization) / AI Search Strategy

AI search engines (Google AI Overviews, ChatGPT Search, Perplexity) synthesize answers from clear, verifiable, structured entities. While **no single schema or file guarantees AI citations**, the following evidence-based practices maximize eligibility:

1. **Unambiguous Entity Graph (`Dentist` + `Physician` + `MedicalProcedure`):**
   - Connect `MT Multi-Speciality Dental Clinic` (`@type: Dentist`, `address` in Wandoor, Malappuram, Kerala 679328) → `employee`/`member` (`@type: Physician` on `/dentists/[slug]`) → `availableService` / `MedicalProcedure` on `/services/[slug]`.
2. **Doctor Authorship & Medical Review (E-E-A-T):**
   - Display each doctor's exact degree (`BDS` / `MDS`), specialization, and years of experience on `/dentists/[slug]` and link `/news/[slug]` articles to a real clinic doctor (`author` + `reviewedBy`).
3. **Structured Factual Answers:**
   - Keep treatment duration, recovery time, ideal candidate bullets, and step-by-step process blocks concise and factual on `/services/[slug]` (already supported by `ServiceDetailBody`).
4. **Conversational Q&A Readiness:**
   - Example conversational queries patients ask AI assistants:
     - *"Which is a good multi-speciality dental clinic near Wandoor bus stand?"*
     - *"Where can I get painless root canal treatment or dental implants in Wandoor, Malappuram?"*
     - *"Is MT Multi-Speciality Dental Clinic in Wandoor open on Sundays, and how do I book?"*
     - *"How long does a dental implant or root canal take, and what is the recovery time?"*
   - Answer these factually on `/`, `/contact`, `/services/[slug]`, and `/news/[slug]` without keyword stuffing or unverified claims.
5. **Full Crawlability:**
   - Ensure `robots.ts` allows `/` (and does not block AI/search crawlers unintentionally) and `sitemap.xml` lists every canonical service, doctor, and article URL on `https://www.mtmultispecialitydental.com`.

---

## 14. Prioritized Keyword Matrix

*(Volume & KD are marked `Unavailable` because Google Keyword Planner / paid SEO tool data was not accessed; no numbers are fabricated.)*

| Priority | Primary Keyword | Secondary Variations | Search Intent | Geo Relevance | Existing Target Page | Recommended Target Page | Competition (Observed) | Search Volume | Ranking Opportunity | Business Relevance |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **P1** | Dental clinic in Wandoor | Dental clinic Wandoor, dental care in Wandoor | Local Transactional | High (Wandoor) | `/` (unoptimized) | `/` | Moderate (Directories + 2–3 local sites) | Unavailable | **High** | **Critical** |
| **P1** | Multispeciality dental clinic in Wandoor | Multi speciality dental clinic Wandoor, MT dental Wandoor | Local Transactional / Navigational | High (Wandoor) | `/` | `/` | Low-Moderate | Unavailable | **Very High** | **Critical** |
| **P1** | Dentist in Wandoor | Best dentist in Wandoor, dental specialist Wandoor | Local Transactional | High (Wandoor) | `/doctors` & `/dentists` | `/dentists` & `/` | Moderate | Unavailable | **High** | **Critical** |
| **P1** | Best dental clinic in Wandoor | Top dental clinic in Wandoor | Commercial Investigation | High (Wandoor) | `/` | `/` & `/about` | Moderate | Unavailable | **High** | **High** |
| **P1** | Dental clinic near Wandoor | Dentist near Wandoor | Local Transactional | High (Catchment) | None explicitly | `/` & `/contact` | Low-Moderate | Unavailable | **High** | **High** |
| **P1** | Root canal treatment in Wandoor | Painless RCT Wandoor, endodontist Wandoor | Urgent / Local Transactional | High (Wandoor) | Bundled in `/services/dental-treatment` | `/services/root-canal-treatment` *(confirm)* | Moderate (`jmcdentalclinic.com`, `fathimadent.in`) | Unavailable | **High** | **High** |
| **P1** | Dental implants in Wandoor | Tooth implant Wandoor, implantologist Wandoor | Commercial Investigation | High (Wandoor) | `/services/dental-implants` (demo seed) | `/services/dental-implants` *(confirm)* | Moderate | Unavailable | **High** | **High** |
| **P1** | Dental braces in Wandoor | Orthodontics Wandoor, clear aligners Wandoor | Commercial Investigation | High (Wandoor) | None | `/services/orthodontics-braces` *(confirm)* | Moderate | Unavailable | **High** | **High** |
| **P2** | Teeth cleaning & whitening in Wandoor | Scaling Wandoor, teeth whitening Wandoor | Local Transactional / Commercial | High (Wandoor) | `/services/dental-hygiene`, `/services/teeth-whitening` | `/services/teeth-cleaning`, `/services/teeth-whitening` *(confirm)* | Low-Moderate | Unavailable | **High** | **Medium-High** |
| **P2** | Tooth extraction & wisdom tooth removal Wandoor | Wisdom tooth surgery Wandoor | Urgent / Transactional | High (Wandoor) | Bundled in `dental-treatment` | `/services/tooth-extraction` *(confirm)* | Low | Unavailable | **High** | **Medium-High** |
| **P2** | Pediatric dentistry in Wandoor | Kids dentist Wandoor, child dental clinic Wandoor | Commercial / Local | High (Wandoor) | None | `/services/pediatric-dentistry` *(confirm)* | Low | Unavailable | **High** | **Medium-High** |
| **P3** | Dentures, crowns & bridges in Wandoor | Dental prosthetics Wandoor, tooth cap Wandoor | Commercial Investigation | High (Wandoor) | `/services/dental-prosthetics` | `/services/dental-prosthetics` *(confirm)* | Low | Unavailable | **High** | **Medium** |
| **P3** | Gum treatment & cosmetic veneers Wandoor | Periodontics Wandoor, dental veneers Wandoor | Commercial / Informational | High (Wandoor) | `/services/dental-veneers` | `/services/dental-veneers`, `/services/gum-treatment` *(confirm)* | Low | Unavailable | **Medium-High** | **Medium** |
| **P3** | Dental clinic in Malappuram district | Dentist near Pandikkad / Thiruvali / Kalikavu | Regional | Medium | None | `/about` & `/contact` | Moderate-High | Unavailable | **Medium** | **Medium** |
| **P4** | Dental clinic in Malappuram | Best dental clinic in Malappuram, dentist in Malappuram | Regional | Low-Medium | None | `/` (secondary entity context) | **High** (`zenithdentalcentre.in`, `midac.in`, `astondentals.com`) | Unavailable | **Low** | **Low-Medium** |

---

## 15. Recommended Website Page Architecture

### Canonical Public URL Structure
- `/` — Homepage (Wandoor Multi-Speciality Dental Clinic hub, core treatments, featured doctors, reviews, booking CTA)
- `/about` — Clinic story, mission, how we work, stats *(308 redirect `/our-clinic` → `/about`)*
- `/services` — All dental treatments + case studies *(308 redirect `/treatments` → `/services`)*
- `/services/[slug]` — Dedicated treatment pages for confirmed services *(308 redirect `/treatments/[slug]` → `/services/[slug]`)*
- `/dentists` — Specialist team directory *(308 redirect `/doctors` → `/dentists`)*
- `/dentists/[slug]` — Individual doctor profile *(308 redirect `/doctors/[slug]` → `/dentists/[slug]`)*
- `/gallery` — Clinic photos, videos, before-and-after transformations
- `/news` & `/news/[slug]` — Patient education articles authored/reviewed by clinic doctors
- `/contact` — Full NAP, embedded Google Map, Wandoor Bus Stand directions, hours, booking form *(308 redirect `/contacts` → `/contact`)*
- `/book` — Dedicated online & WhatsApp appointment booking page
- `/faq` *(Optional P3)* — Clinic-wide & appointment FAQs (or keep FAQs embedded on `/services/[slug]` + `/book`)

---

## 16. Recommended Implementation Order (Next Phase: Phase 3)

1. **Client Confirmation Gate (Before Code Changes):** Confirm exact offered treatments, official opening hours, doctor names/degrees/photos, real Google review count (or whether to keep dynamic/omit static counts), and exact geo-coordinates.
2. **Phase 3A — Technical SEO & Canonical Consolidation:** Fix `NEXT_PUBLIC_SITE_URL`, add 308 redirects for duplicate routes, expand `sitemap.ts`, add `metadataBase` + canonicals + OG/Twitter tags, fix double `<title>` bug, add `noindex` to `/admin/*`, and add `not-found.tsx`/`error.tsx`.
3. **Phase 3B — Local SEO & Structured Data:** Update default metadata and copy with Wandoor, Malappuram, Kerala; enrich `Dentist` JSON-LD on `/`; add `MedicalProcedure`, `Physician`, `Article`, and `BreadcrumbList` schemas; embed Google Map on `/contact`.
4. **Phase 3C — Content, Treatment Pages & GEO:** Populate confirmed `/services/[slug]` pages, enable `ServiceFaqSection` + `FAQPage` schema, and publish doctor-reviewed `/news/[slug]` guides.

---

## 17. Sources & Research Limitations

### Sources Accessed (Date Accessed: 2026-12-25)
1. **Justdial** (`justdial.com`) — *Supports:* Local Wandoor & Malappuram clinic listings including MT Multi-Speciality Dental Clinic (MKH Building, Angadipoyil, Wandoor; hours & phone), We Care, Cosmo Surge, Crown, Ayisha, JMC, Liberty, and Modern Dental.
2. **Dialndial** (`dialndial.com`) — *Supports:* MT Multi-Speciality Dental Clinic address (MKH Building, near Bus Stand, Angadipoyil, Wandoor), hours, and phone `+91 62822 26373`.
3. **IndiaMART** (`indiamart.com`) — *Supports:* Directory listing presence for MT Multi-Speciality Dental Clinic.
4. **Practo** (`practo.com`) — *Supports:* Local Wandoor directory results (We Care Multi-Speciality Dental Clinic, Bismi Dental Clinic).
5. **JMC Dental Clinic** (`jmcdentalclinic.com`) — *Supports:* Wandoor competitor services (RCT, orthodontics, implants, laser, pediatric), location (Bypass Junction / Kalikavu Road, Wandoor), and practitioner details.
6. **Fathima Dental Clinic** (`fathimadent.in`) — *Supports:* Wandoor competitor established 1998, location (Valanchery–Nilambur Road, Wandoor), services, and working hours.
7. **Life Care Speciality Dental Clinic & Laser Centre** (`lifecarelaser.in`) — *Supports:* Cited in general Wandoor dental searches; `site:lifecarelaser.in` returned no indexed pages during check.
8. **M32 Dental Centre** (`m32dental.com`) & YouTube (`youtube.com`) — *Supports:* Nilambur competitor MDS team structure, microscopic RCT, laser, Zenaura aligners, and location.
9. **D Care Dental Family Clinic** (`dcaredentalclinics.com`) — *Supports:* Pandikkad competitor services and doctor panel.
10. **Zenith Dental Centre** (`zenithdentalcentre.in`), **MIDAC** (`midac.in`), **Aston Dentals** (`astondentals.com`), **Moulana Hospital** (`moulanahospital.com`), **Maanu Memorial Hospital** (`maanuhospitals.com`), **Carmel Dental Care** (`carmeldentalcare.in`), **Maria Dental Clinic** (`mariadentalclinic.com`) — *Supports:* Regional Malappuram, Manjeri, Kottakkal, Perinthalmanna, and Pandikkad competitor landscape.
11. **Repository Files** (`SEO_DISCOVERY_AUDIT.md`, `supabase/COMPLETE_SETUP_AND_SEED.sql`, `supabase/seed_dentix_demo.sql`) — *Supports:* Existing route inventory, technical gaps, and demo seed treatment records.

### Research Limitations
- **No Paid SEO Tool / Google Keyword Planner Access:** Exact monthly search volumes, keyword difficulty (KD), and CPC figures are unavailable and explicitly marked `Unavailable`.
- **No Private Analytics / GSC / GBP Access:** Live traffic, impressions, click-through rates, and live Supabase production database rows were not accessed.
- **SERP Personalization & Localization:** Live search results vary by user GPS location, device, and personalization; search results observed here represent point-in-time evidence only.
