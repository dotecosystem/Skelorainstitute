# v8.8

- Testimonials: flowing cards on the home page, redesigned cards on the Testimonials page.
- Google review button above the map. Admin menu: Insights moved to the top.
- Build obfuscation default is "balanced".

# v8.7

- "Import website defaults" now keeps banner videos.
- Removed the public "Create account" option from the Admin sign-in (users are added in Supabase).
- wrangler.toml: corrected Supabase URL and complete public variables.

# v8.6

- Footer credit spelling fixed (Dot Ecosystem). Mobile header logo no longer has a white box.
- Home panel renamed to Office Administration & HR Management. Excel course is now Advanced Excel, Power Query & Power BI (same URL).
- Course cards hide Duration/Eligibility when there is nothing to show.
- Production build obfuscation default is now "full". schema.sql re-run no longer reopens direct enquiry inserts. New migration 010.

# v8.0 changes (cinematic redesign: pure white page, royal-blue top bar)

- Whole site restyled in the DNEG manner: pure white pages with black text, a royal-blue top bar only, photo hero fading into the page, oversized tight headlines, hairline rules, square corners, pill buttons, one amber accent from the logo, one white band (Why SKELORA).
- css/main.css rewritten as ONE stylesheet (the six stacked override layers are gone).
- Header: logo, Request a call, MENU. The menu is a full-screen overlay on every screen size; the header slides away on scroll down and returns on scroll up.
- Home: hero with four programme links, programme cards, new campus block with live India time and Back to top in the footer.
- Call/WhatsApp floating buttons appear after the hero. Stacked-page effect removed (js/components/stack-pages.js deleted).
- Smaller type scale; software, simulator and hiring-partner rails are soft neumorphic tiles on a pale surface.
- Menu items rise in one by one and fade out on close; page changes fade out/in.
- Hero: TV ad video plays first (muted, Sound button), then the three banner pictures at banner size; hero text sits under the banner. Course covers are the supplied Logistics / Accounting / Office Administration posters. All earlier banners, industrial-visit and illustrative covers removed.
- v8.1: light glass look with burgundy accents (white + soft rose/blue washes), floating glass header with link pill and round Menu button. Hero = text left, video/banners right in a glass frame; no controls, double-click/double-tap goes to the next one (small sound button on the video). Courses are hover-to-open panels. Home order: hero, courses, software, simulators, hired-by, then the rest.
- v8.2: no side menu. Burgundy glass top bar holds every link (Programmes has a hover dropdown); below 1280px the Menu button drops the same links as a burgundy glass panel. Hero banner has no frame and melts into the page. Course panels start equal and open on hover/click; long lists scroll. Logo no longer stretched.
- v8.3: hero picture area blends into the page (multiply blend, soft edges). The TV-ad video is shown in a light treatment (CSS filter) so its dark ground becomes the page colour; remove the `.banner-slide video { filter }` rule to get the original dark video back.
- v8.4: phone fixes: one-column cards again on small screens, icon panel layout, no live blur on phones, quicker reveal/page animations, hero video re-encoded smaller (1024px, ~2.4MB) with the light look baked in (gold stays gold) instead of a runtime CSS filter, first video preloads. Hero order on phones: title, video, text.
- v8.5: two blog articles by Ananthu Shaji (js/data/defaults.js `articles`), article page is a book-style reader (cover + scrolling pages, page numbers, progress bar). About: "Welcome to Skelora" label. Course photos replaced (assets/covers). Logo without pill; top menu burgundy neumorphic. Crash courses label: "Short Term / Professional Crash Courses"; its icon sits in the corner.
- (superseded) Illustrative stock images (laptop, notebook, warehouse model, accounting/office covers) removed. Logistics uses the real Vizhinjam visit photo; accounting, office and crash courses show icon covers until real photos are added (drop assets/covers/<name>.jpg or upload in the admin).
- Content, admin app, Supabase and SEO build are unchanged.

# v7.6 changes

- Utility pages (enquire, find-your-programme, privacy, terms) are noindex and not in the sitemap, so fewer pages of the site compete in results.

# v7.5 changes (SEO)

- Real URLs instead of #/hash routes; every page is pre-rendered at build time (jsdom) with its own title, description, canonical, Open Graph and JSON-LD; sitemap.xml, robots.txt and a no-index 404.html are generated. SITE_URL is now required for production builds.
- Six local-search landing pages (practical training, logistics, accounting, office administration, SAP MM/FICO, simulator-based training) with factual content, FAQs (FAQPage schema) and a "how to choose" checklist. Footer links to them.
- Home title no longer claims "Best"; see docs/SEO.md for why and for the Google setup steps.
- Fix: asset-folder README.txt files no longer fail `npm run check`.

# v7.3 changes

- Images in assets/banners, assets/gallery and assets/facilities can have ANY file name (spaces/capitals/png/webp fine). scripts/assets-manifest.mjs lists the folders; the build runs it automatically (`npm run manifest` for no-build use). Captions come from file names; 01-, 02- prefixes set order.

# v7.2 changes

- Admin: new Certifications and Facility photos sections (with logo/photo upload); import-defaults covers certifications; brochure file is protected from accidental delete; enquiry list no longer shows an empty email link. Admin cache VERSION bumped.
- Website: certifications and facility photos are read from the database; Google link defaults to the institute Google profile; enquiry form hands the lead to WhatsApp/email if the server endpoint is missing or locked (never a dead error).
- Supabase: run supabase/migrations/007_certifications_facilities.sql once.
- Verified end to end with a mock Supabase (admin add/edit/delete -> website shows it) and with the production build.

# v7.1 changes

- Restyled the whole site as Neumorphism + Brutalism: soft raised/pressed surfaces for info cards, chips and inputs; thick black borders and hard offset shadows for buttons, CTA panel, programme flip cards, certification cards and marquee tiles. Yellow accent, black label tags, dot-grid sheets. Header stays blue.

# v7.0 changes

- Removed the logo loading screen.
- Stacked pages: each section is a sheet; the next one slides up over it with rounded top corners and a shadow, the covered one dims (js/components/stack-pages.js + CSS at end of main.css). Off for reduced-motion.
- Facilities page: new "beyond the classroom" intro paragraph.

# v6.9 changes (loader, since removed)

- Loading screen: white page with the logo flips up over its top edge like a book page, with a moving shadow cast on the site (js/components/page-turn.js + CSS at end of main.css). ~1.4s minimum, 5s max, reduced-motion = fade.

# v6.8 changes

- Design layer: Modern Swiss (left-aligned grid, hairline section rules, numbered-rule labels, tight Inter headings) + glassmorphism panels + slow liquid background drift and soft button morph. Blue header kept. Marquees stay blur-free for smoothness.

# v6.7 changes

- Theme: blue header only (top bar + nav); every other section, footer and drawer is white with black text.
- Hero: "Practical Training for Real-World Careers in Thiruvalla" plus new paragraph (defaults.js; a value saved in admin "Website Text" still overrides it).
- Software + hiring flows: removed blurred animated blobs and backdrop-filter, GPU-only transforms, no lazy-loaded logos (fixes the lag).
- Certifications page: certificate specimen removed.
- Mobile polish for hero, cards, flows and certification grid.

# Changes in v6.6 (performance)
See `docs/PERFORMANCE-REPORT.md` for the audit, measurements, files changed and limits. Highlights: cached-first loading, AVIF/WebP responsive images, content-hashed static files with correct immutable caching, balanced obfuscation (-45% JS), index migration 006, asset/lint/benchmark scripts.

# Changes in v6.5
**Security**
- `functions/api/enquiry.js`: Turnstile mandatory unless `ENVIRONMENT` is exactly `development`; server-side verify, fail closed (missing secret 503, verify error/timeout 503, bad/missing token 403), optional hostname binding, origin allowlist, per-IP soft limiter, no secrets in responses.
- `scripts/build.mjs`: production build fails without a real `TURNSTILE_SITE_KEY` (and rejects Cloudflare test keys and secret Supabase keys); `npm run build:dev` for local.
- `001` FIXED a bug in the rate-limit triggers (they must be SECURITY DEFINER or anonymous inserts are refused).
- `002` rewritten: drops every INSERT policy for anon/authenticated by catalog lookup, revokes INSERT, refuses to run unless the RPC and token hash exist.
- `004` rewritten: `is_admin()` requires `aal2` when enforcement is ON; enforcement starts OFF; `enable_mfa_enforcement()` refuses unless every admin has a verified TOTP factor; `disable_mfa_enforcement()` for emergencies; both only from the SQL editor.
- `005` new: public `site_settings` readable only for an allowlist of keys (+ check constraint); private settings moved to admin-only `admin_settings`; the admin app routes `general` there.
- `_headers`: HSTS 2y, Permissions-Policy, COOP, stricter admin CSP, `/api/*` no-store. `cloudflare/*.json` rule definitions, `wrangler.toml` environments, `.dev.vars.example`.
**Site**
- Enquiry form: email and highest qualification removed (done in v6.4; migration 003).
- Gallery: phone-style tight square grid, tagline on each tile, lightbox with description, previous/next, swipe and arrow keys. Admin photos have Tagline + Description fields.
- Certifications: premium gold-on-navy cards and an illustrative certificate specimen (labelled as a specimen).
