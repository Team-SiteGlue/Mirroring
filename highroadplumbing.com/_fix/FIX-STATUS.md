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

## Owner repo supplied: `https://github.com/Team-SiteGlue/Mirroring`

- Repo metadata (public GitHub API): **public, empty, created 2026-12-30T14:09:37Z**, default branch `main`, no commits/branches at the time checked. Description: “Mirrored sites”.
- Cloned it locally to `/Users/jimwanek/Documents/deepseek-harness/default-workspace/mirroring-repo`.
- Created branch **`fix/highroadplumbing-audit`** with commit **`4fb0a92`** (plus a docs follow-up commit): the 44-page preview in `highroadplumbing.com/` plus its `llms.txt`, the audit, and `_fix/` evidence. Root `README.md` explains the staged changes.
- **Push failed: `remote: Permission to Team-SiteGlue/Mirroring.git denied to EasyGPTBuilders` (HTTP 403).** The local GitHub identity is `EasyGPTBuilders`. A GitHub API probe confirmed the existing credential is read-only for repo contents: `POST .../git/blobs` → `403 Resource not accessible by personal access token` (`accepted contents=write`). No token or credential value was printed or placed in chat.
- So the commit is local-only. A portable copy is [highroadplumbing-audit.bundle](highroadplumbing-audit.bundle) (git bundle of the branch).

**What is needed:** add `EasyGPTBuilders` as a collaborator with write access to `Team-SiteGlue/Mirroring` (or use a token/connection that has contents:write), then I can push `fix/highroadplumbing-audit`. I can alternatively prepare a PR from a fork if you prefer.

## To finish on the real site

1. **Provide the owner GitHub repository URL** (for the site code). Then I can call `repo_connect` with it, apply the two approved changes on a branch, run the theme/build checks, and give you the reviewed diff. `repo_connect` records a pending request; it is not a live connection.
2. **Or SiteGlue owner verification:** the MCP server reports owner OAuth is not configured for this account. Connect/verify the owner through SiteGlue (or your own authenticated SiteGlue MCP connection) so `mirror_start`, `fix_propose`, `preview_deploy`, and `publish_subdomain` can stage a preview.
3. **Production/cutover is a separate approval.** Nothing here authorizes a publish, deploy, DNS change, or cutover. Ownership must be verified first.

If there is no repo (the site is WordPress/Elementor), the same two changes are manual: (a) upload `llms.txt` to the website root; (b) change the Elementor/Astra page wrapper exactly as above in the Astra child theme. The local preview demonstrates the result.

## Files

- [proposed-llms.txt](proposed-llms.txt) — the exact file to add.
- [local-preview/](local-preview/) — 44-page local preview, `llms.txt`, local `robots.txt`.
- [local-preview-check.json](local-preview-check.json) — browser verification results.
- [changes.diff](changes.diff) — concise change description/diff.
- [raw/](raw/) — SiteGlue attempt outputs.
- [../screenshots/local-preview-home-desktop.png](../screenshots/local-preview-home-desktop.png) — the preview with the local-preview banner.
