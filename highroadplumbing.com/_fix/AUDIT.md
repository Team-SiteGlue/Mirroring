# High Road Plumbing — ARO, AEO, SEO & CRO audit

**Target:** https://www.highroadplumbing.com/  
**Audited:** December 30, 2026 (America/Denver)  
**Skill:** `audit-my-website`, Version 4, 2026-12-29 — content SHA-256 `a155ba5967dfa2d44ecc76c8b9983e043fe144917d76381d984075ae039e8795`  
**Mode:** public crawl only; read-only. No credentials used, no form submitted, no outbound messages, no writes or changes to the site.  
**SiteGlue crawl ID:** `281eca97-14b9-4109-99d3-960f3ece86c5`

## Bottom line

High Road Plumbing's site is in good technical shape. SiteGlue's presence checks returned **ARO 67, AEO 100, SEO 100, CRO 80**. Two gaps survive live verification:

1. **No `/llms.txt`** — the file returns HTTP 404. This is the single ARO check definitely failing.
2. **No `<main>` landmark on 31 of 44 pages** — including the homepage, contact, about, all service and location pages. All 13 blog posts do have one.

Two SiteGlue findings did **not** survive live verification and should not be acted on:

- **The CRO "no contact or booking form" finding is a false negative.** The form is a cross-origin Housecall Pro iframe that JavaScript loads after the page loads. In a real Chrome render at desktop and mobile, the form is present and usable on `/`, `/contact/`, and `/about/` (not submitted). All 44 pages contain the iframe in their served HTML.
- **The structured-data guidance omits the street address and hours.** Those facts are publicly published on `/contact/` and in the footer of all 44 pages. Do not publish the MCP's shortened `Organization` recommendation as-is. The site already has an identical, complete `Plumber` JSON-LD block on all 44 pages, including the address, phone, opening hours and real profile URLs.

SiteGlue's scores are **presence-check scores from crawled HTML — not rankings, traffic, or Core Web Vitals measurements**. I did not re-score the site. The 80 CRO score rests entirely on the form false negative, so treat it as unreliable rather than as a real conversion gap.

## Required fact evidence (live page verification)

| Fact | Verified value | Live evidence |
|---|---|---|
| Address | **7345 S Pierce St, Suite 100C, Littleton, CO 80128** | `/contact/`: “Our office is at 7345 S Pierce St, Suite 100C, Littleton, CO 80128.” The same address is in the footer on **44/44** pages. The `Plumber` JSON-LD PostalAddress matches. |
| Phone | Display: **(720) 263-1345**; href `tel:+17202631345` → **+1 720 263 1345** | 44/44 pages have the visible phone and that tel link. The JSON-LD phone is `+1-720-263-1345`. The only other tel link is Xcel Energy's `800-895-2999` on `/gas-lines/`, quoted in context. No percent-encoded tel hrefs were found. |
| Homepage heading count | **1 H1**: “Plumber in Littleton, CO” | Served HTML has 1 H1 + 23 H2 (24 headings; no H3–H6). All **44/44** pages have exactly one H1. SiteGlue: “One main heading per page — 11 of 11 pages have exactly one h1.” |
| Hours | **Mon–Fri 8 AM–6 PM; Sat 9 AM–3 PM; closed Sunday** | `/contact/`: “Hours: Monday to Friday 8 AM to 6 PM, Saturday 9 AM to 3 PM, closed Sunday”. Footer on 44/44 pages: “Mon to Fri 8 to 6, Sat 9 to 3, closed Sunday”. JSON-LD has Mon–Fri 08:00–18:00 and Sat 09:00–15:00 (Sunday omitted, matching the visible closure). |
| Real social profiles | Google Business Profile: `https://www.google.com/maps?cid=12674841727828887819` · Thumbtack: `https://www.thumbtack.com/co/littleton/affordable-plumbing-services/high-road-plumbing/service/451243504624451595` | Both are in the `Plumber` `sameAs` on 44/44 pages. The Google Maps CID is also the destination of “Read our Google reviews” on 44/44 pages. **No** Facebook, Instagram, LinkedIn, X or YouTube business profiles were found. No share endpoints appear in `sameAs`. |
| `/llms.txt` | **Missing — HTTP 404** | `crawl_public_site` → `site.llms: false`; `validate_llms_txt` → `status: missing`, issue “/llms.txt was not readable as a public text file.” The live 404 is the normal “Page Not Found - High Road Plumbing” page with `noindex`. **There are no llms.txt links to report.** |

Supporting quote: homepage hero — “High Road Plumbing is a plumber in Littleton, CO. We work on homes and small businesses in Littleton and the southwest Denver area.” Homepage trust block — “5.0 stars from more than 100 Google reviews.”

## Prioritized findings

### 1. HIGH — Add a real `/llms.txt`

**Evidence**

- SiteGlue crawl: `site.llms: false`.
- `validate_llms_txt`: `"status": "missing"`, `"present": false`, issue `"/llms.txt was not readable as a public text file."`
- Independent live fetch: `GET https://www.highroadplumbing.com/llms.txt` → **404**.
- There is no llms.txt content, so there are no links to validate.

**Fix plan (not started)**

Publish one reviewed text file at `https://www.highroadplumbing.com/llms.txt`. It should use only facts already visible on the site — name, verified phone, email, address, hours, service pages, service-area pages, about, FAQ, contact — with absolute links. Do not include unverified claims, placeholder plans, share URLs, or the 404 legal/utility pages. Owner review is required before publishing. SiteGlue has a `generate_llms_txt` tool, but I did not generate or publish a replacement in this audit.

### 2. HIGH — Add a `<main>` landmark to the shared page template

**Evidence**

- SiteGlue `run_site_audit`: “Main content landmark — FAIL — 1 of 11 pages; missing on /, /contact/, /about/”.
- Live HTML scan of all 44 pages: **13 of 44 have a `<main>`** (all 13 blog posts); **31 of 44 have none**.
- Homepage has a `<header>`, six `<nav>` elements and a `<footer>`, but no `<main>` and no `role="main"`. Its “Skip to content” link jumps to `<div id="content" class="site-content">`.

**Fix plan (not started)**

Change the shared content wrapper from `<div id="content">` to `<main id="content">` (or wrap only the primary content in `<main>`) so header/footer stay outside. Verify one main landmark per page across the non-blog templates. This is a semantic/accessibility fix and the clearest remaining ARO item after `/llms.txt`.

### 3. LOW / optional — polish, not failed checks

- **No `Service` JSON-LD anywhere on the site.** The site has `Plumber` (LocalBusiness subtype) and FAQPage markup, plus Person/Article nodes, but no Service entities. Add a Service block only to pages that actually describe that service; use name, provider (the existing `#organization`), areaServed and url.
- **FAQPage markup covers 22 of 44 pages** (most service and location pages; SiteGlue: 5 of 11 crawled). It is not on the homepage, contact, about, blog index or blog posts. Do not add FAQ markup where the visible Q&A is absent; expanding real FAQ content on money pages would be an AEO opportunity.
- **`robots.txt` sets `Crawl-delay: 10`.** That asks bots that honor it to wait 10 seconds between requests (about 7 minutes for 44 pages). It is not blocking; lowering it would be friendlier to AI/search crawlers.
- **Empty alt text:** every image has an `alt` attribute (0 missing), but **293 of 459 images have `alt=""`** (22 of 27 are empty on the homepage — logos, stars, repeated icons, some photo tiles). Empty alt is correct for decorative images but check that any image that conveys content has a real description. SiteGlue's “Image descriptions — 11 of 11” check only confirms the attribute exists.
- **`areaServed` misses Cherry Hills Village**, which the `/service-area/` page says it serves (“We also work in Cherry Hills Village.”). It also uses “Denver, CO” while the page says “South Denver.” Optional alignment cleanup.
- **Profile breadth:** only the Google Business Profile and Thumbtack profile are published. If there are other genuine profiles (e.g. Facebook), add them to `sameAs`; do not add share links.
- **`/ada-compliance/` is an orphan page.** It is in the sitemap and returns 200, but **0** of the 44 pages link to it in an `<a href>` (no inlinks found in the HTML). Add it to the footer or another sensible internal link block if it should be discoverable, or remove it from the sitemap if not.

## What SiteGlue MCP returned — and the corrections

| MCP tool | Result | Live recheck / correction |
|---|---|---|
| `crawl_public_site` | 44 sitemap URLs; **11 pages fetched**; robots true, sitemap true, **llms false**, https true; safety: public crawl only, no writes, no credentials | Confirmed. I independently fetched all 44 sitemap URLs; all returned 200. |
| `extract_business_facts` | Phone `(720) 263-1345`, email, business name, website, H1; **address unknown, hours unknown** | Wrong on both: `/contact/` and the 44/44 footer publish `7345 S Pierce St, Suite 100C, Littleton, CO 80128` and full hours including Sunday closed. Its email value `kaleb@highroadplumbing.comHours` is a tag-stripping artifact; the page has the email and hours in separate `<p>` elements. |
| `run_site_audit` | ARO **67**, AEO **100**, SEO **100**, CRO **80** | ARO: llms fail and main landmark fail confirmed. AEO: 44/44 pages have valid JSON-LD; FAQPage on 22. SEO: confirmed 44 unique titles, 44 unique descriptions, 44 self-canonicals, exactly one H1 per page, all 44 in sitemap and 200. CRO: the only failed check (contact form) is a false negative — do not rely on the 80. |
| `validate_llms_txt` | missing / not readable | Confirmed by live 404. |
| `structured_data_guidance` | 27 valid blocks, no issues; recommends an `Organization` block **without** address or hours | Do not use the recommendation as-is. Live pages publish address and hours. Existing `Plumber` block is identical on all 44 pages and already includes full PostalAddress, telephone, openingHoursSpecification, sameAs and credentials. |

### MCP misreads that matter

- **Contact form — 0 of 11 pages (CRO failure).** Wrong. All 44 served pages contain `<iframe id="hcp-lead-iframe" data-hrp-src="https://book.housecallpro.com/lead-form/High-Road-Plumbing/0165a05c7bd944a290028acfb2c3443b" loading="lazy">`; no `src` until the inline loader assigns it after page load (2-second timer), scroll, pointer/key input, `#contact-form`, or viewport intersection.
  - Chrome desktop 1440 and mobile 390: the iframe loads on `/`, `/contact/` and `/about/`.
  - Frame title “Lead form”; one `<form>` with 7 inputs, 1 textarea and 2 buttons; visible fields: First name, Last name, Phone number, Service details, “How urgent is your request?”, Upload pic, marketing-consent checkbox, “Contact us” button.
  - **I did not submit it**, so delivery is unverified.
  - Screenshot: [contact-mobile-form.png](screenshots/contact-mobile-form.png)
- **Business structured data — “2 of 11 pages”.** I could not reproduce this count. The same `Plumber` JSON-LD block (same SHA-256 across the site: `228fda2f090f…`) is present and parses on **44/44** pages. It includes the street address, geo, Mon–Sat opening hours, telephone, website, image, founder, licences, areaServed and both sameAs URLs. The check passes either way, but the count is not reliable.
- **Main landmark — “1 of 11 pages”.** Consistent with live: 13/44 total (the 13 blog posts); 31 missing.

## Already working (verified live)

- **44/44 sitemap URLs return HTTP 200.** Two child sitemaps: `post-sitemap.xml` (13 URLs) + `page-sitemap.xml` (31 URLs) = 44 unique URLs, exactly equal to the set fetched. No sitemap gaps. `robots.txt` declares `Sitemap: https://www.highroadplumbing.com/sitemap_index.xml`. All 43 unique internal links found land on sitemap URLs; one sitemap page (`/ada-compliance/`) has no internal inlinks (see optional list).
- **Metadata:** 44/44 unique titles (all ≤58 chars), 44/44 unique meta descriptions (141–154 chars), 44/44 self-referencing canonicals, 44/44 `index, follow` robots meta, 44/44 meta viewport.
- **Headings:** exactly one H1 on every page; homepage has 1 H1 and 23 H2. No heading-level H3–H6 on home; sitewide 44 H1, 479 H2, 185 H3.
- **HTTPS and redirects:** `http://` and the non-www host both resolve to `https://www.highroadplumbing.com/`; `/contact` resolves to `/contact/`.
- **Structured data:** 44/44 pages have parseable JSON-LD; identical `Plumber` block on all 44; 22/44 FAQPage; breadcrumbs on 43/44; **no invalid JSON-LD blocks**.
- **Contact paths:** visible phone + tap-to-call sitewide; Housecall Pro lead form loads on desktop and mobile (as above); homepage hero has “Call (720) 263-1345” and “Send us a note”.
- **Trust:** homepage shows “5.0 stars from more than 100 Google reviews” with six named testimonials and a link to the Google profile; license numbers MP.03000654 and PC.0004503 appear in the footer.
- **`/thank-you/` is `noindex`** and is correctly not in the sitemap.
- **Accessibility basics:** `<html lang="en-US">`, “Skip to content” link (but see the `<main>` finding), header/nav/footer landmarks present.
- **No duplicate titles or meta descriptions; no broken sitemap URLs; no missing alt attributes.**

## ROI and plan quotes

`plan_quote` returned a quote-only response (`billed: false`, `checkout: false`, `ownerBillingApprovalRequired: true`) — no charge, no subscription, no checkout:

| Plan | Monthly | Setup fee | Monthly credits |
|---|---:|---:|---:|
| Basic | **$49** | $199 | 100 |
| Sticky | **$199** | $299 | 500 |
| Ultra Bond | **$399** | $499 | 1,500 |

USD. Summaries from the tool: Basic — AI-native website & live chat; Sticky — full AI visibility, conversion & MCP; Ultra Bond — full 23-agent GTM team. These are quotes only; no payment or provisioning occurred.

**ROI was not calculated.** The owner did not supply the four inputs the skill requires: **customer value, close rate, volume, and conversion rate**. `roi_calculate` was therefore not called, and no default assumptions were treated as measured results. Missing: those four real business inputs.

## Coverage and measurement limits

- SiteGlue's free crawl fetched **11 of the 44 sitemap URLs** (25%) — homepage plus a small sample. I independently fetched **all 44** sitemap URLs and verified the HTML counts above against the live pages; those 44 live fetches are the basis for the sitewide numbers.
- **Core Web Vitals (field): not obtained.** Google PageSpeed Insights API returned HTTP 429 (daily quota exhausted); no Lighthouse or CrUX field data. One unthrottled headless-Chrome lab run on this Mac (not field data, not throttled):
  - home mobile: LCP 2,076 ms, FCP 2,076 ms, CLS 0.0005, TTFB ~145 ms, 1 long task (53 ms), 72 resources / 980,068 transfer bytes.
  - home desktop: LCP 824 ms, FCP 824 ms, CLS 0.081, TTFB ~157 ms, 74 resources / 1,225,103 transfer bytes.
  - Treat these as rough lab observations only; they are not a Core Web Vitals assessment.
- No form was submitted; delivery/booking flow beyond form existence is unverified. No credentials used, no outbound messages, no paid actions, and **no live-site changes, rebuild, publish, or deploy** were made.
- Owner review is required before any live change. Domain ownership/approval remains unverified.

## Evidence files

| File | Purpose |
|---|---|
| [evidence-summary.json](evidence-summary.json) | Machine-readable counts, required facts, plan quotes, corrections |
| [raw/live_analysis.json](raw/live_analysis.json) | Per-page HTML analysis (44 pages) |
| [raw/rendered/form_frame_check.json](raw/rendered/form_frame_check.json) | Rendered Housecall frame fields and URLs |
| [raw/rendered/lab_vitals.json](raw/rendered/lab_vitals.json) | Lab LCP/CLS observation |
| [raw/live_manifest.json](raw/live_manifest.json) | Fetched URLs, status and saved paths |
| [raw/crawl_public_site.json](raw/crawl_public_site.json) | SiteGlue crawl (11 pages, 44 sitemap) |
| [raw/run_site_audit.json](raw/run_site_audit.json) | SiteGlue presence checks / scores |
| [raw/extract_business_facts.json](raw/extract_business_facts.json) | MCP facts — address/hours corrected above |
| [raw/validate_llms_txt.json](raw/validate_llms_txt.json) | Missing /llms.txt |
| [raw/structured_data_guidance.json](raw/structured_data_guidance.json) | Guidance — do not use its shortened Organization block |
| [raw/pagespeed_quota.json](raw/pagespeed_quota.json) | PageSpeed HTTP 429 details |
| [raw/plan_quote_basic.json](raw/plan_quote_basic.json) | Published plan quotes |
| [screenshots/contact-mobile-form.png](screenshots/contact-mobile-form.png) | Mobile render showing the loaded Housecall Pro form |

---

**Fix it with Team SiteGlue or your favorite AI agent?**
