/* ==========================================================================
   SKELORA — SEO layer (seo.js)
   Per-page <title>, description, canonical, robots, Open Graph and JSON-LD structured data.
   Used by the live site on every route change AND by the build, which pre-renders every route to
   static HTML so search engines read real content on real URLs.
   Everything stated here is a fact from the site data. No ratings, no rankings, no invented hours.
   ========================================================================== */
(function () {
  "use strict";
  var SK = (window.SK = window.SK || {});
  var D = SK.data, A = SK.api;
  var C = function () { return window.SKELORA_CONFIG || {}; };
  var PATHMODE = function () { return !!C().pathRouting; };
  var SITE = function () { var s = C().siteUrl || (location.protocol === "file:" ? "" : location.origin); return String(s || "").replace(/\/+$/, ""); };
  var NAME = "SKELORA";

  var META = {
    home: { t: "Practical Training Institute in Thiruvalla | SKELORA", d: "Practice-first training in logistics, accounting, office administration and SAP MM/FICO at TK Road, Thiruvalla. Simulators, real software, online and offline." },
    about: { t: "About SKELORA | Skill Training Institute, Thiruvalla", d: "SKELORA is a practical skill-training institute in Thiruvalla, Kerala, built on simulator-based learning, hands-on software and mentoring for real workplaces." },
    admissions: { t: "Admissions | SKELORA Thiruvalla", d: "How to join SKELORA in Thiruvalla: choose a programme, check eligibility, fees and batches, and request a call back. Online, offline and hybrid classes." },
    certifications: { t: "Certifications | SKELORA Thiruvalla", d: "Certification pathways linked to SKELORA programmes, including NSDC, SAP, Tally, Zoho Books and Microsoft. Availability varies by programme; ask admissions." },
    facilities: { t: "Facilities & Classes | SKELORA Thiruvalla", d: "Classrooms and learning environment at SKELORA, Marthoma Building, TK Road, Thiruvalla, with approachable trainers and offline, online and hybrid learning." },
    gallery: { t: "Photo & Video Gallery | SKELORA Thiruvalla", d: "Photos and videos from SKELORA, Thiruvalla: classes, industrial visits, simulator training sessions and learner activities at TK Road." },
    blog: { t: "Blog: Logistics, Accounting & Career Guides | SKELORA", d: "Practical articles and career guides on logistics, accounting, SAP and office administration from the SKELORA training team in Thiruvalla, Kerala." },
    testimonials: { t: "Trainee Testimonials | SKELORA Thiruvalla", d: "Read what learners say about practical, simulator-based training in logistics, accounting and office administration at SKELORA, TK Road, Thiruvalla." },
    contact: { t: "Contact SKELORA | TK Road, Thiruvalla", d: "Call 7736071200, WhatsApp or visit SKELORA at Marthoma Building, TK Road, Thiruvalla, Kerala. Ask about courses, eligibility and batches." },
    enquire: { t: "Admissions Enquiry | SKELORA Thiruvalla", d: "Request a call back from SKELORA, Thiruvalla. Tell us your background and goals and the admissions team will help you choose a programme.", noindex: true },
    find: { t: "Find Your Programme | SKELORA Thiruvalla", d: "Answer a few questions to see which SKELORA programme fits you: logistics, accounting, office administration or a professional crash course.", noindex: true },
    crash: { t: "Professional Crash Courses | SKELORA Thiruvalla", d: "Short professional courses at SKELORA, Thiruvalla: Tally Prime, QuickBooks, Zoho Books, SAP MM, SAP FICO, GST/VAT and Advanced Excel with Power BI." },
    courses: { t: "Courses in Thiruvalla | Logistics, Accounting, Office | SKELORA", d: "All SKELORA programmes in Thiruvalla: diplomas in logistics, accounting and office administration, plus SAP, Tally and Excel crash courses." },
    privacy: { t: "Privacy Policy | SKELORA Thiruvalla", d: "How SKELORA, Thiruvalla, Kerala collects, uses and protects the information you share through the enquiry form, phone, WhatsApp and this website.", noindex: true },
    terms: { t: "Terms of Use | SKELORA Thiruvalla", d: "Terms of use for the SKELORA website and enquiry services. SKELORA Institute, Marthoma Building, TK Road, Thiruvalla, Kerala.", noindex: true },
    notFound: { t: "Page not found | SKELORA", d: "This page could not be found.", noindex: true }
  };
  var DIV = { logistics: "Logistics & Supply Chain Courses in Thiruvalla", accounting: "Accounting & Finance Courses in Thiruvalla", office: "Office Administration & HR Courses in Thiruvalla" };

  function trim(s, n) { s = String(s || "").replace(/\s+/g, " ").trim(); return s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, "") + "\u2026"; }
  function abs(p) { if (!p) return ""; if (/^https?:/i.test(p)) return p; var s = SITE(); return s ? s + "/" + String(p).replace(/^\.?\//, "") : ""; }
  function isoDur(t) { var m = String(t || "").match(/(\d+)\s*(day|week|month|year)/i); return m ? "P" + m[1] + ({ day: "D", week: "W", month: "M", year: "Y" })[m[2].toLowerCase()] : ""; }

  function setMeta(attr, key, val) {
    var el = document.head.querySelector("meta[" + attr + '="' + key + '"]');
    if (!val) { if (el && el.parentNode) el.parentNode.removeChild(el); return; }
    if (!el) { el = document.createElement("meta"); el.setAttribute(attr, key); document.head.appendChild(el); }
    el.setAttribute("content", val);
  }
  function setLink(rel, href) {
    var el = document.head.querySelector('link[rel="' + rel + '"]');
    if (!href) { if (el && el.parentNode) el.parentNode.removeChild(el); return; }
    if (!el) { el = document.createElement("link"); el.setAttribute("rel", rel); document.head.appendChild(el); }
    el.setAttribute("href", href);
  }

  function org() {
    var c = D.contact, s = SITE(), same = (D.social || []).map(function (x) { return x.href; }).filter(function (h) { return h && /^https?:/.test(h) && !/search_query|search\/results|wa\.me/.test(h); });
    return {
      "@context": "https://schema.org", "@type": ["EducationalOrganization", "LocalBusiness"], "@id": s + "/#organization", name: "SKELORA Institute", alternateName: NAME,
      url: s + "/", logo: abs("assets/images/skelora-logo-gold-sm.png"), image: abs("assets/images/og-image.png"), slogan: "A powerful Aura of Skills",
      description: "Practical, simulator-based skill training in logistics and supply chain, accounting and finance, office administration and SAP MM/FICO in Thiruvalla, Kerala.",
      telephone: "+91" + c.phone, email: c.email,
      address: { "@type": "PostalAddress", streetAddress: "Marthoma Building, TK Road", addressLocality: "Thiruvalla", addressRegion: "Kerala", addressCountry: "IN" },
      areaServed: [{ "@type": "City", name: "Thiruvalla" }, { "@type": "AdministrativeArea", name: "Pathanamthitta" }],
      knowsAbout: ["Logistics", "Supply chain management", "Accounting", "Office administration", "SAP MM", "SAP FICO", "Tally Prime"],
      sameAs: same
    };
  }
  function crumbs(list) {
    var s = SITE();
    return { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: list.map(function (x, i) { var o = { "@type": "ListItem", position: i + 1, name: x[0] }; if (x[1] !== undefined) o.item = s + x[1]; return o; }) };
  }
  function faqLd(list) {
    return { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: list.map(function (f) { return { "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } }; }) };
  }

  /* -> { title, description, path, image, robots, ld:[...] } for a resolved route; may return a Promise (articles) */
  function build(res, r) {
    var page = res.page, ctx = res.ctx || {}, path = r.path ? "/" + r.path + "/" : "/", m = META[page], out = { path: path, image: abs("assets/images/og-image.png"), robots: "index,follow,max-image-preview:large", ld: [org()], type: "website" };
    var home = ["Home", "/"];
    if (SK.landing && SK.landing.pages[ctx.slug] && page === "landing") {
      var c = SK.landing.pages[ctx.slug]; out.title = c.title; out.description = c.desc;
      out.ld.push(crumbs([home, [c.link, path]]), faqLd(c.faqs));
      return out;
    }
    if (page === "programme") {
      var p = D.getProgramme(ctx.slug);
      if (!p) { out.title = META.notFound.t; out.description = META.notFound.d; out.robots = "noindex,follow"; return out; }
      var nm = p.name, crash = p.kind !== "diploma";
      var t = crash ? nm + " Training in Thiruvalla | SKELORA" : (nm.length <= 52 ? nm + " in Thiruvalla | SKELORA" : nm + " | SKELORA");
      var d = (p.description && p.description.length > 60) ? p.description : nm + ": practical, simulator-based training in Thiruvalla at SKELORA, TK Road." + (p.duration ? " Duration: " + p.duration + "." : "") + (p.eligibility ? " Eligibility: " + p.eligibility + "." : "") + " Online, offline and hybrid classes.";
      out.title = t; out.description = trim(d, 158);
      var img = p.image ? abs(p.image) : ""; if (img) out.image = img;
      var course = { "@context": "https://schema.org", "@type": "Course", name: nm, description: trim(d, 300), url: SITE() + path, provider: { "@type": "EducationalOrganization", name: "SKELORA Institute", url: SITE() + "/" },
        inLanguage: "en-IN", hasCourseInstance: [{ "@type": "CourseInstance", courseMode: ["onsite", "online", "blended"], location: { "@type": "Place", name: "SKELORA, Marthoma Building, TK Road, Thiruvalla" } }] };
      if (isoDur(p.duration)) course.hasCourseInstance[0].courseWorkload = isoDur(p.duration);
      out.ld.push(course, crumbs([home, ["Programmes", "/courses/"], [nm, path]]));
      return out;
    }
    if (page === "category") {
      var dv = D.divisions.filter(function (x) { return x.id === ctx.category; })[0];
      out.title = (DIV[ctx.category] || (dv ? dv.name : "Programmes")) + " | SKELORA"; out.description = trim((dv ? dv.intro : "") + " At SKELORA, TK Road, Thiruvalla.", 158);
      out.ld.push(crumbs([home, ["Programmes", "/courses/"], [dv ? dv.name : "Programmes", path]]));
      return out;
    }
    if (page === "article") {
      return A.getArticle(ctx.slug).then(function (a) {
        if (!a) { out.title = META.notFound.t; out.description = META.notFound.d; out.robots = "noindex,follow"; return out; }
        out.title = trim(a.title, 58) + " | SKELORA"; out.description = trim(a.excerpt, 158); out.type = "article";
        if (a.image) out.image = abs(a.image) || out.image;
        out.ld.push({ "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.excerpt, datePublished: a.date, dateModified: a.date, image: out.image, mainEntityOfPage: SITE() + path,
          author: { "@type": "Organization", name: a.author || NAME }, publisher: { "@type": "Organization", name: "SKELORA Institute", logo: { "@type": "ImageObject", url: abs("assets/images/skelora-logo-gold-sm.png") } } },
          crumbs([home, ["Blog", "/blog/"], [a.title, path]]));
        return out;
      });
    }
    m = m || META.home; out.title = m.t; out.description = m.d; if (m.noindex) out.robots = "noindex,follow";
    if (page === "home") { out.ld.push({ "@context": "https://schema.org", "@type": "WebSite", name: NAME, url: SITE() + "/" }, faqLd(D.faqs)); }
    else if (page !== "notFound") out.ld.push(crumbs([home, [(m.t.split("|")[0] || "").trim(), path]]));
    return out;
  }

  function apply(res, r) {
    return Promise.resolve(build(res, r)).then(function (o) {
      var pm = PATHMODE(), url = pm ? SITE() + o.path : "";
      document.title = o.title;
      setMeta("name", "description", o.description);
      setMeta("name", "robots", o.robots);
      setLink("canonical", pm && o.robots.indexOf("noindex") < 0 ? url : "");
      setMeta("property", "og:type", o.type);
      setMeta("property", "og:title", o.title);
      setMeta("property", "og:description", o.description);
      setMeta("property", "og:url", url);
      setMeta("property", "og:image", o.image);
      setMeta("name", "twitter:card", "summary_large_image");
      setMeta("name", "twitter:title", o.title);
      setMeta("name", "twitter:description", o.description);
      setMeta("name", "twitter:image", o.image);
      [].slice.call(document.head.querySelectorAll('script[data-seo]')).forEach(function (n) { n.parentNode.removeChild(n); });
      o.ld.forEach(function (j) { var s = document.createElement("script"); s.type = "application/ld+json"; s.setAttribute("data-seo", "1"); s.textContent = JSON.stringify(j); document.head.appendChild(s); });
      return o;
    });
  }
  SK.seo = { apply: apply, build: build, META: META };
})();
