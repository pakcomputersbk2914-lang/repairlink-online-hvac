# Project Context — RepairLink.online

- Domain: https://repairlink.online/
- Scope: USA HVAC information and location directory only; 12 HVAC service topics.
- Hosting project: Cloudflare Worker `repairlink-online-hvac`, with static assets from this repository.
- Repository: `pakcomputersbk2914-lang/repairlink-online-hvac`, branch `main`.
- Public street address and business email: intentionally omitted; do not invent.
- Coverage: preserve the 18 existing state/district directories, 4,120 existing city pages, and 55 existing neighborhood pages. Do not add new states, ZIP codes, cities, or neighborhoods without supplied source data.
- The previously missing state hubs for Colorado, Iowa, Illinois, and Kentucky have now been created from existing city pages.
- Public site copy must not name upstream coverage vendors or application partners.
- RepairLink is an independent information and connection website, not an HVAC contractor. Do not invent providers, testimonials, reviews, licenses, certifications, prices, or availability.
- Temporary Call Now placeholder: 202-555-0100, clearly marked DEMO ONLY / NOT ACTIVE. Worker adds a Call Now header CTA to every page; non-location pages receive two in-main CTAs (near the introduction and near the bottom); location pages receive the header CTA and footer call-for-ZIP-availability wording plus referral disclosure and Disclaimer link. The number is not a real campaign line and must never be described as connecting callers to providers.
- Replace the demo placeholder with a dedicated approved HVAC tracking line only after it is issued and tested.
- Keep the Disclaimer, Privacy Policy, Terms, accessibility information, sitemap, and robots.txt accurate.
- Do not deploy to production until the user confirms the complete audit is finished.
