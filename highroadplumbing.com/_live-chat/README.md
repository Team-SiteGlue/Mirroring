# High Road Plumbing — staged live chat (add-live-chat skill)

**STATUS: LOCAL PREVIEW ONLY — not installed, not live, not provisioned, not activated.**
Owner approval is still required before anything goes live. Nothing in this folder was
written to the customer site, deployed, or sent.

- Site: https://www.highroadplumbing.com
- Date: 2026-12-30 (America/Denver)
- Skill: `add-live-chat`, Version 4, 2026-12-29 (loaded via SiteGlue MCP `skills/get` + `resources/read`; SHA-256 `1911211e5ff7920c29118f4da828fa3a71d3c544fe262ed3ccb23e7a4f8c63cc`)
- SiteGlue `stage_live_chat` result: **staged true / live false / provisioned false / activated false / sent false / published false / ownerApproved false / ownerApprovalRequired true**
  - stagingId `e4908a1d-f981-4636-b4e7-83f3e252ff1b`
  - crawlId `a50654d4-e445-4df9-bd8b-565209706df8`
  - createdAt `2026-12-30T16:12:38.851Z`

## Review it

From the `highroadplumbing.com` folder:

```bash
python3 -m http.server 4784 --bind 127.0.0.1
# then open
# http://127.0.0.1:4784/_live-chat/preview.html
```

The workspace copy is currently served on loopback at http://127.0.0.1:4784/

- **Staging hub:** http://127.0.0.1:4784/_live-chat/preview.html
- **Try it in the site layout:** http://127.0.0.1:4784/ (launcher at bottom-left, labelled PREVIEW)
- Test pages: `/`, `/contact/`, `/faq/`, `/water-heater/`

The same snippet is wired into all 44 local preview pages (and only there). The page
banner still says “LOCAL PREVIEW — proposed audit fixes staged in the workspace … not
published.” The chat is also a local preview and says so in the panel.

## What was staged

| File | What it is |
|---|---|
| `knowledge-base.json` | **130 answer entries**, each with a source URL: 111 unique FAQPage Q&As (from 22 live FAQ pages, 117 Q&A pairs → 111 unique), 3 contact-page facts, 4 curated starter variants, 12 service-lead starters. All 130 answers were token-matched against the visible text of their source page. |
| `chat-config.json` | Bot greeting/notice/fallback, handoff methods and triggers, guardrails, placement settings, stage IDs, activation requirements. |
| `chat-data.js` | `window.HRP_CHAT_DATA` bundle (config + KB) — no fetch at runtime. |
| `widget.js` + `widget.css` | Dependency-free widget: offline matcher, answer bubbles with source links, quick-question chips, “Need a person?” block, bottom-left placement. |
| `embed-snippet.html` | Three-line snippet for the site footer (stylesheet + data + widget). Staged only; not in the live theme. |
| `preview.html` | Local staging hub / live demo. |
| `APPROVAL.md` | Owner decision list. |
| `test-report.json` | Browser test evidence: **94/94 checks passed**. |
| `layout/` | Measured screenshots (mobile/desktop launcher and open chat). |
| `layout-check.json`, `placement-eval.json` | First layout probe + candidate placement comparison. |
| `status.json` | Machine-readable status. |

The workspace audit copy (`highroadplumbing-audit/live-chat/`) also holds the build scripts,
raw SiteGlue responses and the full verification notes (`REPORT.md`).

## How the assistant behaves

- Answers only from `knowledge-base.json`. No model call, no external service, no fetch/XHR.
- Every answer shows a clickable source link (the live FAQ or service page it came from).
- No confident match, ambiguous match, or a question about prices/availability/booking → fallback copy and the handoff block. It does not guess.
- The handoff block is always visible in the panel: **Call (720) 263-1345**, **kaleb@highroadplumbing.com**, **Send us a note** (`/contact/#contact-form`).
- A visitor who says “talk to a person” gets the handoff reply, not an attempt to keep the conversation.
- Urgent line (quoted from the public contact page): “Burst pipe, big leak or a backup? Shut the water off if you can, then call (720) 263-1345. Urgent calls get priority.”
- Gas smell guidance quoted from the public FAQ: leave the building without touching switches or lighting anything, then call 911 or your gas utility once you are well away.
- Preview label in the panel, launcher badge, subtitle and footnote. Nothing is stored (no cookies, no localStorage) and nothing is sent.
- **Lead capture is not configured.** No chat lead store, CRM, email/SMS delivery, or live-agent queue exists. The only handoff paths are the visitor-initiated phone, email and existing contact-form links. This is stated in `chat-config.json`.

## Layout check — measured, not assumed

Run against the local preview at **390×844** and **1440×1000** on `/`, `/contact/`, `/faq/`, `/water-heater/`.

- The live theme already has a fixed **bottom-right dock** (`.elementor-element-289d92e`) with *Call (720) 263-1345* and *Send us a note*. On mobile its full-width container has `pointer-events:none`; only the two icon links are clickable.
- **Rejected — bottom-right at 16px:** covers the existing dock and the CookieYes OK button while the banner is showing.
- **Rejected — stacked directly above the dock:** covers the full-width phone CTA on `/faq/` at 390×844.
- **Chosen — bottom-left launcher, 56×56, 16px edge gap, lifted 12px above the CookieYes bar while it is visible.** The widget re-measures when the banner is dismissed. It also sits well left of the existing dock.
- After the banner is dismissed and after scrolling to page bottom, no measured overlap with any visible call/contact CTA.
- Panel is wide enough to read (min(390px, 100vw−32px)) and sits above the CookieYes accessibility button (z-index 500000). It is 640px tall max on desktop, capped to the viewport on phones.
- The launcher has an accessible label and 56px target; Esc closes the panel and returns focus to the launcher; the log is an ARIA live region; the close control and form controls are labelled.
- Evidence: `test-report.json` (94 checks), `layout/*.png`, `layout-check.json` and `placement-eval.json`.

## What is verified and what is not

Verified from live public pages:

- 44 sitemap pages were in the 2026-12-30 audit snapshot (full 44-page HTML). SiteGlue’s free crawl saw only 11 pages — a preview, not the full site; claims here are limited to the pages actually fetched.
- 22 pages carry FAQPage JSON-LD: 117 Question/Answer pairs → 111 unique questions. All answers were token-verified as visible on the same page (the JSON-LD has slightly different list punctuation from the rendered HTML, so the check is a token-sequence check, not a character-exact one).
- Business facts from the live Contact page: `(720) 263-1345`, `kaleb@highroadplumbing.com`, `7345 S Pierce St, Suite 100C, Littleton, CO 80128`, Mon–Fri 8 AM–6 PM, Sat 9 AM–3 PM, closed Sunday.
- 12 service-page lead paragraphs (verbatim visible copy) and 3 contact facts were added as starter answers. 4 curated starter questions reuse existing verbatim FAQ answers.
- `stage_live_chat`'s own `facts.unknowns` said “address was not found” and “hours was not found” on its 11-page crawl. Per the skill, I rechecked the live Contact page and FAQ: the address and hours are visibly published there and are included above.

Limits / not verified:

- No live chat widget exists on the live site. No chat backend, routing or delivery was configured or tested.
- The current live site still has **no** `/llms.txt` (404 on 2026-12-30); the separate llms.txt preview from the earlier audit is not changed by this work.
- The 44-page repo copy is a static preview snapshot, not the WordPress/Astra child-theme source. The real footer `</body>` was not edited.
- The skill file’s own `Content-SHA256: 02caf…` line does not match its actual SHA-256 (and the digest SiteGlue returned): `1911211e…`. The file and the MCP-served skill text are byte-identical except for this self-reported line; flagging the mismatch for SiteGlue. Content used was the MCP-served skill text.
- No reviews, ROI numbers, prices, rankings, or other claims were invented. The only prices are the site’s own published statements (e.g. “The estimate is free”; no dollar figures were added).

## What is still needed before live

1. **Owner approval** of the knowledge-base answers (130 entries), greeting/fallback copy, handoff methods and triggers, and bottom-left placement — see `APPROVAL.md`.
2. **SiteGlue owner verification** — earlier MCP attempts in this account returned “owner verification required. Owner OAuth is not configured on this server …”. `stage_live_chat` is staged only; there is no live-activation tool exposed for chat.
3. **WordPress/Astra child-theme access** (or an approved code-snippet path) to add the embed snippet, plus a real chat backend / lead-delivery integration if the widget is to actually converse.
4. **Post-install checks** on the live site: launcher on 390px and 1440px, no CTA overlap, cookie bar state, and a real delivery test only after a backend exists.

## Repo notes

- Files live in `highroadplumbing.com/_live-chat/` in this repo.
- The snippet inserted into the 44 local preview pages is ids `HRP-LIVE-CHAT-STAGED` markers, immediately before `</body>`. It loads `/_live-chat/widget.css`, `chat-data.js` and `widget.js`. Remove those three tags + `_live-chat/` to roll the preview back.
- Any live install must not happen from this repo snapshot. This branch is review-only.
