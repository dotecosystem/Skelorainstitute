# SEO and Google: how this site is set up, and what you must do

## What the site does for search engines
* **Real URLs.** Every page has its own address: `/about/`, `/courses/sap-mm/`, `/blog/<article>/`, plus six local landing pages
  (`/practical-training-institute-thiruvalla/`, `/logistics-course-thiruvalla/`, `/accounting-course-thiruvalla/`,
  `/office-administration-course-thiruvalla/`, `/sap-mm-fico-training-thiruvalla/`, `/simulator-based-training-thiruvalla/`).
* **Pre-rendered.** `npm run build` renders every page to static HTML (so Google reads the content without running JavaScript),
  with a unique title, description, canonical URL, Open Graph tags and JSON-LD (organisation + address + phone, courses,
  articles, breadcrumbs, FAQ). Courses and articles you add in the Admin app are included on the next build.
* `sitemap.xml`, `robots.txt` (blocks `/admin/` and `/api/`) and a no-index `404.html` are generated on every build.
* Old `#/about` links still work: they are redirected to `/about/`.
* Without a build (opening `index.html` directly) the site keeps working with `#/` addresses; the SEO files only exist in the built site.

## Honest content rules (keep following them)
* No "best / No.1 / top" claims, no placement numbers, no fake reviews or ratings, no "job guarantee". Google and Indian advertising rules
  both penalise unverifiable claims, and your whole brand is "practical and honest".
* The landing pages answer the questions people really type ("best institute", "SAP MM course", "accounting course") by giving
  facts and a checklist for choosing, and by saying plainly that learners should visit and compare.
* Add real content over time: descriptions and modules for every course (Admin > Courses), a blog article every month, real photos of the
  classroom (Admin > Facility photos), real learner testimonials (with permission).

## One-time setup (about 30 minutes)
1. **Build variable `SITE_URL`** = your final address with https, e.g. `https://www.skelora.in` (the build refuses to run without it).
   Use ONE version (with or without `www`) and redirect the other one to it in Cloudflare (Rules > Redirect Rules).
2. **Google Search Console** (search.google.com/search-console): add your domain as a *Domain property*, verify with the DNS TXT record
   (add it in Cloudflare DNS), then *Sitemaps* > submit `https://YOURDOMAIN/sitemap.xml`. Use *URL inspection* > *Request indexing* on the home page and the six landing pages.
3. **Google Business Profile** (business.google.com): the single most important thing for "institute in Thiruvalla" searches.
   Category "Training centre" (or "Vocational school"), exact address (Marthoma Building, TK Road, Thiruvalla), phone 7736071200, the website address,
   opening hours, photos of the real centre, and a short description. Ask happy learners for honest Google reviews. Keep name, address and phone identical everywhere.
4. Optional: set `GA_ID` (Google Analytics) as a build variable.

## After you change things in the Admin app
The live site shows admin changes immediately for visitors. The **search-engine copy** (the pre-rendered pages and sitemap) updates on the next
build. Trigger one by pushing to GitHub, or automate it: Cloudflare Pages > Settings > Builds > *Deploy hooks* > create a hook, then in Supabase
> Database > Webhooks create one on `content_items` (insert, update, delete) that calls the hook URL. Keep the hook URL private.
New courses added in the admin before the next build still open correctly for visitors (the 404 page boots the app), they just are not in Google until the rebuild.

## Checking it worked
* View source of `https://YOURDOMAIN/courses/sap-mm/`: you should see the course text, `<title>`, `canonical` and `application/ld+json`.
* Rich Results Test (search.google.com/test/rich-results) on the home page and a landing page.
* Search Console > Pages: statuses move from "Discovered" to "Indexed" over days to weeks. Ranking takes weeks to months; nobody can promise a position.

## "My site should appear only once in a search"
Google decides how many results one website gets, and nobody can force it to one (or to many). What the site does to keep your listing clean:
* One canonical address per page (https, one `www`/non-`www` version, trailing slash), so the same page never appears twice.
* Every indexed page targets a different search, so they do not compete with each other.
* Utility pages (enquiry form, programme finder, privacy, terms) are `noindex` and left out of the sitemap, so only real content pages can show in Google.
* The small links under your main result ("sitelinks") are chosen by Google automatically and cannot be switched off. They usually help: they send people straight to Courses or Contact.
* For a branded search ("SKELORA Thiruvalla") you will normally see the home page first, then sitelinks, then your Google Business Profile.
