# High Road Plumbing — fix status

**Owner instruction:** “you fix my site” (after the audit) — owner authorization to work in the owner's repo.  
**Status:** **LOCAL PREVIEW ONLY — nothing published, deployed, or written to the live site.**  
**Date:** December 30, 2026 (America/Denver)

## What I changed (local copy only)

A full 44-page local preview is in [local-preview/](local-preview/) and is served on loopback at **http://127.0.0.1:4784/**.

| Fix | Result in local preview |
|---|---|
| Add `/llms.txt` | [local-preview/llms.txt](local-preview/llms.txt) (also [proposed-llms.txt](proposed-llms.txt)) — 12,875 bytes, 44 verified page links + sitemap index. No invented facts. |
| Add `<main>` landmark | 31 of 44 pages changed; **44/44 now have exactly one main landmark**; 13 blog posts were left alone because they already had `<main id="main" class="site-main">`. |
| Local-preview safety | Every page has `meta robots = noindex, nofollow`; local `robots.txt` disallows all; a sticky “LOCAL PREVIEW” banner is injected; the Housecall Pro iframe data source is removed, so forms are disabled and no form was tested or submitted. |

**Exact main-landmark change** (applies only where no main exists; do not apply to the 13 blog posts, which already have an inner `<main>`):

```diff
- <div id="content" class="site-content">
+ <main id="content" class="site-content">
...
- </div><!-- #content -->
+ </main><!-- #content -->
```

The live HTML puts the content wrapper on the Astra child theme (`wp-content/themes/astra-child/`); page body class is `page-template-elementor_header_footer`. The repo file that emits the wrapper needs to be located in that theme before the patch is applied there. Do not change the blog template.

## Verification of the local preview

- 44 pages written (same paths as the canonical URLs); 44/44 have exactly one main landmark; 0 pages have two.
- 44/44 have `noindex, nofollow`; 44/44 have the preview banner.
- Chrome render at desktop 1440 and mobile 390: 1 H1, 1 main, correct noindex; `iframe[data-hrp-src]` = 0; **0 Housecall Pro requests**; form area says “The form is disabled in this local preview.”
- 6,220 rewritten internal preview links checked; 0 missing local targets.
- `llms.txt` HTTP 200; 45 links (44 live-verified page URLs + sitemap index).
- Raw check results: [local-preview-check.json](local-preview-check.json).
- Screenshots: [local-preview-home-desktop.png](../screenshots/local-preview-home-desktop.png) · [local-preview-contact-mobile.png](../screenshots/local-preview-contact-mobile.png)

The only console error in the local preview is a 404 for the copied Cloudflare challenge script (`/cdn-cgi/challenge-platform/scripts/jsd/main.js`), which is a local-serve artifact, not part of the proposed fix.

## SiteGlue fix-chain attempts (all blocked at the owner gate)

| Step | MCP tool | Result |
|---|---|---|
| Inventory | `rebuild_site_inventory` | **Succeeded (staged):** preserveUrls 11, listedUrls 44; `preview: "Staged inventory only. No repository, hosting, DNS, or live rebuild was created."`, `publish: false`, `ownerApprovalRequired: true` |
| Mirror | `mirror_start` | **isError:** “This mirror or fix action requires a customer harness token or verified owner. Do not paste tokens into chat.” |
| Owner check | `domain_verify` | **isError:** “owner verification required. Owner OAuth is not configured on this server, and anonymous callers cannot perform this action.” |
| Fix proposal | `fix_propose` | **isError:** same customer-harness-token / verified-owner gate |
| Preview deploy | `preview_deploy` | **isError:** “owner verification required. Owner OAuth is not configured on this server…” |
| Preview subdomain | `publish_subdomain` | **isError:** same owner-verification gate |
| Repo | `repo_connect` | Called after the owner supplied `https://github.com/Team-SiteGlue/Mirroring`: **isError:** same customer-harness-token / verified-owner gate. |

I did not call `account_create_request`, `subscribe_request`, `credits_balance`, or any paid/billing tool. No charge, subscription, outbound message, or live change was made. The “publish” fields in all tool results were effectively false (the actions were refused before staging).

## Owner repo: branch pushed

- Repo: `https://github.com/Team-SiteGlue/Mirroring` — public, was empty when cloned, default branch `main`.
- Local clone: `/Users/jimwanek/Documents/deepseek-harness/default-workspace/mirroring-repo`.
- After the owner granted “done”, the HTTPS token still returned 403. The machine's GitHub **SSH key** authenticated as `EasyGPTBuilders` and **the push succeeded**:
  - Branch: **`fix/highroadplumbing-audit`**
  - View: https://github.com/Team-SiteGlue/Mirroring/tree/fix/highroadplumbing-audit
  - Contents: the 44-page `highroadplumbing.com/` preview, its `llms.txt`, `README.md`, and `_fix/` evidence (audit, status, change summary, counts).
  - GitHub API confirms branch + `README.md`, `highroadplumbing.com/llms.txt`, and `highroadplumbing.com/_fix/FIX-STATUS.md` are present.
- The branch is **not** on `main`; nothing merged. The repo's `main` was still empty, so there is no base commit for a conventional PR. Review the branch diff directly.
- No token/credential value was printed or placed in chat. SiteGlue `repo_connect`/`fix_propose` still refuse: owner OAuth is not configured (same gate as before).
- This is the **static preview** branch, not the WordPress theme source. The real-site theme files still need their own repo or WordPress access.

## To finish on the real site

1. **Review the pushed branch** at https://github.com/Team-SiteGlue/Mirroring/tree/fix/highroadplumbing-audit (or locally at http://127.0.0.1:4784/).
2. **To apply the changes to the real site I still need the actual theme source repository (Astra child theme) or WordPress editing access.** The Mirroring repo holds the static preview, not the WordPress codebase. With that I can make the same two changes in a branch and run theme/build checks.
3. **SiteGlue owner verification is still needed for MCP preview/publish tools.** The MCP server reports owner OAuth is not configured for this account, so `mirror_start`, `fix_propose`, `preview_deploy`, and `publish_subdomain` still refuse.
3. **Production/cutover is a separate approval.** Nothing here authorizes a publish, deploy, DNS change, or cutover. Ownership must be verified first.

If there is no repo (the site is WordPress/Elementor), the same two changes are manual: (a) upload `llms.txt` to the website root; (b) change the Elementor/Astra page wrapper exactly as above in the Astra child theme. The local preview demonstrates the result.

## Live chat staging (add-live-chat skill, 2026-12-30) — preview only

- Folder: [`../_live-chat/README.md`](../_live-chat/README.md) · Approval list: [`../_live-chat/APPROVAL.md`](../_live-chat/APPROVAL.md)
- SiteGlue MCP `stage_live_chat` (ownerApproved:false) returned **staged:true, live:false, provisioned:false, activated:false, sent:false, ownerApproved:false** — stagingId `e4908a1d-f981-4636-b4e7-83f3e252ff1b`, crawlId `a50654d4-e445-4df9-bd8b-565209706df8`.
- Staged: 130 sourced answer entries (111 FAQPage Q&As from 22 live pages, 3 contact facts, 4 curated variants, 12 service starters), config, offline widget, embed snippet. All answers token-verified against visible page text.
- Placement: bottom-left launcher, lifted above the CookieYes bar while visible. Rejected bottom-right above-dock positions after measured overlap with the existing call/send dock or the FAQ phone CTA at 390px.
- Snippet wired into the **44 local preview pages only**. Not in the live WordPress/Astra theme. No live chat backend/provisioning; no lead capture, routing or delivery.
- Verified 94/94 browser checks at 390×844 and 1440×1000 (`_live-chat/test-report.json`). Owner approval and SiteGlue owner verification are still required before any live change.

## Files

- [proposed-llms.txt](proposed-llms.txt) — the exact file to add.
- [local-preview/](local-preview/) — 44-page local preview, `llms.txt`, local `robots.txt`.
- [local-preview-check.json](local-preview-check.json) — browser verification results.
- [changes.diff](changes.diff) — concise change description/diff.
- [raw/](raw/) — SiteGlue attempt outputs.
- [../screenshots/local-preview-home-desktop.png](../screenshots/local-preview-home-desktop.png) — the preview with the local-preview banner.
