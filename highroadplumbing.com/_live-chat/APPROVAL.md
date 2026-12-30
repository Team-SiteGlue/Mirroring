# Owner approval checklist — High Road Plumbing live chat

**Nothing here is live.** SiteGlue recorded `staged: true`, `live: false`, `ownerApproved: false`.
This page is the list of decisions the owner (High Road Plumbing) needs to make before a live
chat widget could be provisioned and installed.

SiteGlue staging record: `e4908a1d-f981-4636-b4e7-83f3e252ff1b` · crawl `a50654d4-e445-4df9-bd8b-565209706df8` ·
created 2026-12-30T16:12:38Z.

## Please review and approve (or change)

- [ ] **Knowledge base** — `knowledge-base.json`, 130 entries:
  - 111 unique FAQ answers copied from the 22 live pages' FAQPage Q&A (verified against visible text).
  - 3 contact-page facts (phone / address / email).
  - 4 curated starter questions using verbatim FAQ answers (emergency, free estimates, address, water heater cost).
  - 12 service-page lead-paragraph starters (drain cleaning, leaks, repiping, water heater, tankless, gas lines, main shutoff/PRV, water treatment, water softener, plumbing repair, bath, kitchen).
  - Each entry has a source URL. Tell me which entries to delete or reword; do not activate with entries you have not reviewed.
- [ ] **Bot copy** — greeting, preview notice, fallback, clarify message, urgent line, gas leak line (`chat-config.json` → `assistant`, `handoff`).
- [ ] **Handoff methods** — Call (720) 263-1345 · email kaleb@highroadplumbing.com · “Send us a note” → `/contact/#contact-form`.
- [ ] **Handoff triggers** — unknown/ambiguous question, asks for a person, price/availability/booking specifics, emergencies, complaints/legal/insurance/warranty/medical, time-sensitive questions.
- [ ] **Placement** — bottom-left floating launcher, lifted above the CookieYes bottom bar while visible; not the bottom-right call/send dock and not stacked over it (measured overlaps). See `README.md` → Layout check.
- [ ] **Scope limit** — preview-only widget; no lead capture, no transcript storage, no live agent queue, no outbound messages. A real backend/lead-delivery integration would be a separate project.
- [ ] **Live activation** — you explicitly approve requesting SiteGlue live chat provisioning and inserting the embed snippet in the WordPress site.

## What is explicitly NOT approved / NOT done by this stage

- Nothing was published, deployed, activated, or sent. No outbound message/mail/SMS was sent.
- No customer-site files, WordPress theme, hosting, DNS, or database were changed.
- No paid tool, subscription, card charge, or credit was used.
- No SiteGlue owner verification was completed. Earlier owner-gated MCP calls in this account returned “owner verification required. Owner OAuth is not configured on this server…”. A live chat cannot be provisioned from this stage.
- No chat lead capture / CRM / email delivery exists.
- Preview forms remain disabled. The preview does not collect or store what you type.

## To say yes

Reply with the answers to these three things:

1. “I approve the staged FAQ knowledge base and bot copy” (or list changes).
2. “I approve the bottom-left placement and handoff methods” (or alternate contacts).
3. “I approve a live SiteGlue chat provisioning request and a live widget install” — plus give me WordPress/Astra child-theme access if you want me to insert the footer snippet.

After that, the next steps are still gated by SiteGlue owner verification (currently not
configured for this account) and by a real chat backend existing. The staged widget is
offline-only and is not a live chat service.
