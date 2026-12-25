# RepairLink.online — HVAC Static Website

This repository contains the static HTML/CSS website and Cloudflare Worker for https://repairlink.online/.

## Current project scope
- USA HVAC information and location directory only.
- 12 dedicated HVAC service-topic pages.
- 18 existing state/district directories.
- 4,120 existing city pages plus 55 existing neighborhood pages; preserve all source ZIP/city/neighborhood records and do not invent coverage.
- About, Contact, How It Works, FAQ, Resources, Privacy Policy, Terms, Disclaimer, Accessibility, and 404 pages.
- XML sitemap and robots.txt.
- Responsive layout and HVAC illustration.
- Sitewide demo-only Call Now presentation managed by `worker.js`: header CTA on all pages, two in-main CTAs on non-location pages (intro and lower page), and ZIP-availability call wording plus referral disclosure/Disclaimer link in location-page footers.

## Call button status
The current placeholder is 202-555-0100 and is marked **DEMO ONLY — NOT ACTIVE**. It is not a working call line and cannot satisfy live call tracking or campaign routing. It is a reserved fictional number and is not connected to a provider. Do not represent it as a working call line or live referral route. Replace it with an approved, tested HVAC tracking number before accepting calls or traffic.

## Cloudflare Worker deployment
- Worker name: `repairlink-online-hvac`
- Entry point: `worker.js`
- Static asset directory: repository root
- Configuration: `wrangler.jsonc`
- Do not deploy until the complete site audit is approved.
- After deployment, verify the homepage, service hub, state/city pages, policy pages, sitemap, robots.txt, and mobile call controls.

## Publishing and SEO notes
- Public copy must not mention upstream vendors or application partners.
- No street address, email, fake testimonials, fake reviews, or invented provider credentials.
- RepairLink is an independent information and connection website, not a contractor.
- Coverage listings are informational and do not guarantee current provider availability.
- Do not promise Google rankings or indexing.

