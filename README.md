# RepairLink.online — HVAC Static Website

This package is a static HTML/CSS website for `https://repairlink.online/`.

## Included
- Responsive homepage and shared navigation/footer
- About, Contact, How It Works, FAQ, Resources, Privacy Policy, Terms, Accessibility and 404 pages
- HVAC service hub plus 12 dedicated HVAC service-topic pages
- State directory pages: 51
- City pages: 13001
- Neighborhood guide pages: 80 for selected cities where neighborhood names were checked against public/local references
- XML sitemap and robots.txt
- CSS-only design with small inline JS for filtering city lists

## Coverage dataset audit
- Source file: `HVAC service_areas_zip_city_state.txt`
- Parsed source rows: 20673
- Valid rows with ZIP + city + state: 20589
- Unique ZIP codes: 20589
- Unique city/state combinations: 13001
- State / district codes represented: 51
- Rows omitted because city or state was blank: 84
- ZIP codes are stored as five-character strings to preserve leading zeroes.

The uploaded dataset contains ZIP Code, City and State only. It does not contain neighborhood boundaries or ZIP-to-neighborhood mapping. Neighborhood guides are therefore informational pages only and do not claim that a neighborhood has a specific ZIP assignment.

## Important business / publishing settings
- No street address is included anywhere in public pages.
- No phone number or toll-free number has been invented.
- No business email has been invented.
- Contact page explains that the package has no form backend configured.
- This site does not claim to perform HVAC work or guarantee provider availability, pricing, qualifications or appointments.
- Confirm provider licensing, insurance, availability, pricing and scheduling directly with the provider.
- Do not add LocalBusiness schema until genuine business identity, contact and location details are approved and verified.

## Deploy to Cloudflare Pages
1. Extract this ZIP.
2. Upload the contents of this folder to a GitHub repository (the files in this folder should be at repository root).
3. Connect the repository to Cloudflare Pages.
4. Framework preset: None / Static HTML.
5. Build command: leave blank.
6. Build output directory: `/` (or the repository root, depending on the Cloudflare Pages setup).
7. Add `repairlink.online` as a custom domain and verify DNS/HTTPS.

## Before launch
- Connect a real contact form endpoint if lead submissions are required. The current Contact page is informational and does not collect/send submissions.
- Add approved contact details only when supplied.
- Review Privacy Policy and Terms with appropriate legal guidance, especially before enabling forms, analytics, call tracking or advertising.
- Test all links, forms (once connected), mobile layouts and canonical URLs on the deployed domain.
- Submit `https://repairlink.online/sitemap.xml` in Google Search Console.

## SEO notes
The package includes descriptive page titles, meta descriptions, canonical URLs, semantic headings, internal links, mobile-responsive CSS, crawlable HTML, sitemap and robots.txt. The city pages contain unique ZIP-code lists derived from the supplied source data.

Search rankings, impressions, traffic and indexing cannot be guaranteed. Publishing thousands of location pages can be considered low-value or doorway content if pages do not provide distinct user value. Review and enrich city pages with verified local information before expecting strong organic performance. Do not create false neighborhood coverage claims.

## Future data updates
When new coverage data is supplied, replace the source dataset only after checking its schema, then regenerate the city/state pages and sitemap. Preserve leading zeroes in ZIP codes.
