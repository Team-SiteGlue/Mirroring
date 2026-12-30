# Team SiteGlue — Mirroring

This branch, `fix/highroadplumbing-audit`, stages the two high-priority audit fixes for **highroadplumbing.com** as a static review preview.

**Local preview only. Nothing here is published or connected to the live site.**

## Review the fixes

- Preview entry: [`highroadplumbing.com/index.html`](highroadplumbing.com/index.html)
- Service-side preview of `llms.txt`: [`highroadplumbing.com/llms.txt`](highroadplumbing.com/llms.txt)
- Fix status and evidence: [`highroadplumbing.com/_fix/FIX-STATUS.md`](highroadplumbing.com/_fix/FIX-STATUS.md)
- Original audit: [`highroadplumbing.com/_fix/AUDIT.md`](highroadplumbing.com/_fix/AUDIT.md)
- Change summary: [`highroadplumbing.com/_fix/changes.diff`](highroadplumbing.com/_fix/changes.diff)
- Machine-readable evidence: [`highroadplumbing.com/_fix/evidence-summary.json`](highroadplumbing.com/_fix/evidence-summary.json)

## What is staged

1. **`llms.txt`** — built from the 44 live-verified page titles/meta descriptions plus the address, phone, email, hours and both real profile URLs. No invented facts. 44 page links + sitemap link.
2. **`<main>` landmark** — added to the 31 non-blog pages that lacked one (all 13 blog posts already had one). All 44 preview pages now have exactly one main landmark.
3. The preview copies are all **`noindex, nofollow`**, have a sticky **LOCAL PREVIEW** banner, a robots.txt that disallows all, and **forms disabled** (the Housecall Pro iframe data source is removed; no form submission was tested).

## View it locally

```bash
cd highroadplumbing.com
python3 -m http.server 4784 --bind 127.0.0.1
# open http://127.0.0.1:4784/
```

## Apply to the real site

The real theme source is not in this repo yet. `FIX-STATUS.md` contains the exact template change and the SiteGlue owner-verification gate status. Owner approval is required before any production change. Do not publish this branch to the live domain.
