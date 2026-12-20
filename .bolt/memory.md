# Project memory

## Product intent & audience

- App name: **Mandela Global Bridge** — a transparent, anti-scam services bridge connecting Ethiopia and the UAE.
- Core feature set: visa tracking, passport booking/renewal, flight comparisons, cargo tracking, Verified Agent ID checking, 3-Way Digital Contracts, and split-payment anti-fraud rules.
- Roles include end users and **Advisors** (fixed salary + commission on verified bookings; all payouts approval-gated by a Super Admin).
- Audience spans Ethiopian users (travel, cargo, documents) and Advisors; multi-language support is expected.
- "About & Full Platform Guide" page exists: mission, per-feature walkthroughs, Advisor role/commission/payout rules; reachable from the Account tab and via a public route.

## Brand personality & voice

- Trust, transparency, anti-scam positioning; emphasis on "no middlemen between you and your money."
- Guide-style content is step-by-step and educational.

## Visual design & UX direction

- Stack: Vite + React, with a generated route tree (typegen/build workflow) and i18n locale files per language.
- i18n: English (EN), Afaan Oromoo (OM), Amharic (አማ/AM); pages must follow the app language switcher; new UI text requires keys in all three locale files.
- Page-level SEO meta tags and titles are used for shareable public links (Google/WhatsApp/Advisor sharing).
- Tests include a translation-completeness test that validates locale key structure; update it when adding keys.

## Decisions, constraints & rationale

- Public About page carries its own SEO title/description so shared links render a clear preview.
- Split-payment and payout flows are treated as anti-fraud rules to document explicitly in user-facing copy.
- A stale translations test (pre-existing Oromo `notifications` label mismatch) was updated to match current locale files; suite now passes 27/27.

## Open questions & assumptions

- Assuming Super Admin approval gating applies to all Advisor payouts, not just some.
- Public link slug/URL for the About page not yet confirmed as final for marketing use.