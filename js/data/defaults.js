/* ==========================================================================
   SKELORA — local content layer (ported 1:1 from the React project's
   src/lib/skelora-content.ts, skelora-banners.ts and skelora-blog.ts).

   This file is the OFFLINE FALLBACK and the starting point for the admin app
   ("Import website defaults"). When Supabase is configured (js/services/config.js),
   js/services/api.js overrides these with the rows managed in the admin app.

   All asset paths are written WITHOUT a leading slash and relative to the site
   root (e.g. "assets/banners/x.jpg"). js/components.js prefixes the correct
   "../" depth for pages inside /courses/.
   ========================================================================== */
(function () {
  "use strict";

  var contact = {
    phone: "7736071200",
    email: "Skelorainstitute@gmail.com",
    whatsappMessage: "Hello SKELORA, I am interested in learning more about your courses.",
    instagram: "https://www.instagram.com/skelorathiruvalla/",
    address: ["Marthoma Building", "TK Road, Thiruvalla"]
  };
  contact.whatsapp = "https://wa.me/917736071200?text=" + encodeURIComponent(contact.whatsappMessage);
  contact.map = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("SKELORA Institute Thiruvalla");

  var categories = [
    { id: "logistics", number: "01", name: "Logistics & Supply Chain Management", to: "courses/logistics.html", caption: "Build skills that keep the world moving.", icon: "truck" },
    { id: "accounting", number: "02", name: "Accounting & Finance", to: "courses/accounting.html", caption: "Bring clarity to the world of business.", icon: "calculator" },
    { id: "office", number: "03", name: "Office Administration & HR", to: "courses/office-administration.html", caption: "Develop the skills behind a workplace.", icon: "briefcase" }
  ];

  var courses = [
    { name: "Post Graduate Diploma in Logistics & Supply Chain Management", duration: "1 Year", eligibility: "Degree", category: "logistics" },
    { name: "Professional Diploma in Logistics & Supply Chain Management", duration: "1 Year", eligibility: "Plus Two / Degree", category: "logistics" },
    { name: "Diploma in Logistics & Supply Chain Management", duration: "6 Months", eligibility: "Plus Two / Degree", category: "logistics" },
    { name: "Diploma in Warehouse Management", duration: "6 Months", eligibility: "Plus Two / Degree", category: "logistics" },
    { name: "Certified Logistics Operations Professional", duration: "6 Months", eligibility: "Any Logistics Degree / Diploma Holders", category: "logistics" },
    { name: "Professional Diploma in International Accounting & Finance", short: "PDIAF", duration: "1 Year", eligibility: "Degree & Above", category: "accounting" },
    { name: "Professional Diploma in Corporate Accounting", short: "PDCA", duration: "6 Months", eligibility: "Plus Two / Degree / PG", category: "accounting" },
    { name: "Diploma in Business Accounting", short: "DBA", duration: "3 Months", eligibility: "Plus Two & Above", category: "accounting" },
    { name: "Professional Diploma in Office Administration & HR Management", short: "PDOAM", duration: "6 Months", eligibility: "Plus Two / Degree / PG", category: "office" }
  ];

  var crashCourses = [
    "Logistics Documentation (Simulator Training)",
    "Advanced Excel, Power Query & Power BI",
    "SAP MM",
    "SAP FICO",
    "Tally Prime",
    "QuickBooks",
    "Zoho Books",
    "GST, VAT & Corporate Tax"
  ];

  var enquiryCourses = [
    "Logistics & Supply Chain Management",
    "Warehouse Management",
    "Accounting & Finance",
    "Office Administration & HR",
    "Logistics Documentation",
    "Advanced Excel, Power Query & Power BI",
    "SAP MM",
    "SAP FICO",
    "Tally Prime",
    "QuickBooks",
    "Zoho Books",
    "GST, VAT & Corporate Tax"
  ];

  var benefits = [
    ["Simulator-Based Training", "Practice workplace responsibilities in a simulated environment."],
    ["Real Work Exposure", "Connect your learning with real-world workflows."],
    ["Industry-Relevant Certification", "Develop skills with industry-relevant certification pathways."],
    ["Hands-On Software", "Build confidence through practical software experience."],
    ["AI-Integrated Learning", "Explore AI-integrated learning alongside professional skills."],
    ["Expert Trainer Guidance", "Learn with expert trainer guidance."],
    ["Individual Attention", "Receive individual attention throughout your learning journey."],
    ["Project-Based Learning", "Put your knowledge into practice through projects."],
    ["Flexible Live Training", "Choose online, offline or hybrid live training."],
    ["Internship Opportunity", "Explore internship opportunities as part of your career journey."],
    ["Mentoring & Career Guidance", "Get mentoring and guidance for your next career step."],
    ["3-Year Interview Support", "Continue your journey with three-year interview support."]
  ];

  var certificationNames = ["NSDC", "SAP", "Zoho Books", "Microsoft", "Tally", "QuickBooks", "BESI", "Nergy Vidhya"];
  var certifications = certificationNames.map(function (n) { return { name: n, logo: "", note: "" }; });
  var trainees = ["Dhanush Prasad", "Rakesh AR", "Anees Rahman", "Akhil Nair", "Jolly Varghese"];

  var divisions = [
    {
      id: "logistics", name: "Logistics & Supply Chain Management", to: "courses/logistics.html",
      caption: "Build skills that keep the world moving.",
      intro: "Diploma programmes in logistics, supply chain and warehouse management, supported by simulator training in logistics documentation.",
      careerAreas: ["Logistics and supply chain operations", "Warehousing and distribution", "Shipping and logistics documentation"],
      relatedCrash: ["logistics-documentation-simulator-training", "sap-mm"]
    },
    {
      id: "accounting", name: "Accounting & Finance", to: "courses/accounting.html",
      caption: "Bring clarity to the world of business.",
      intro: "Diploma programmes in business, corporate and international accounting, with hands-on practice in the accounting software used in workplaces.",
      careerAreas: ["Business and corporate accounting", "Finance and accounts support", "Accounting software operations"],
      relatedCrash: ["tally-prime", "quickbooks", "zoho-books", "sap-fico", "gst-vat-corporate-tax"]
    },
    {
      id: "office", name: "Office Administration & HR", to: "courses/office-administration.html",
      caption: "Develop the skills behind a workplace.",
      intro: "A professional diploma in office administration and management, built around the everyday responsibilities of a modern workplace.",
      careerAreas: ["Office administration and coordination", "Front office and records management", "Human resources support"],
      relatedCrash: ["advanced-excel-power-bi"]
    }
  ];

  function slugify(value) {
    return String(value).toLowerCase().replace(/&/g, " ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  function categoryName(id) {
    for (var i = 0; i < categories.length; i++) if (categories[i].id === id) return categories[i].name;
    return "";
  }

  var diplomaProgrammes = courses.map(function (c) {
    var p = {
      slug: slugify(c.name), name: c.name, kind: "diploma", area: c.category,
      duration: c.duration, eligibility: c.eligibility,
      enquiryCourse: c.name.indexOf("Warehouse") !== -1 ? "Warehouse Management" : categoryName(c.category),
      software: [], modules: []
    };
    if (c.short) p.short = c.short;
    return p;
  });

  var crashMeta = {
    "Logistics Documentation (Simulator Training)": { area: "logistics", software: ["Logistics documentation simulator"], enquiryCourse: "Logistics Documentation" },
    "Advanced Excel, Power Query & Power BI": { area: "general", software: ["Microsoft Excel", "Power Query", "Power BI"], slug: "advanced-excel-power-bi" },
    "SAP MM": { area: "logistics", software: ["SAP MM"] },
    "SAP FICO": { area: "accounting", software: ["SAP FICO"] },
    "Tally Prime": { area: "accounting", software: ["Tally Prime"] },
    "QuickBooks": { area: "accounting", software: ["QuickBooks"] },
    "Zoho Books": { area: "accounting", software: ["Zoho Books"] },
    "GST, VAT & Corporate Tax": { area: "accounting", software: [] }
  };

  var crashProgrammes = crashCourses.map(function (name) {
    var m = crashMeta[name] || { area: "general", software: [] };
    return {
      slug: m.slug || slugify(name), name: name, kind: "crash", area: m.area,
      enquiryCourse: m.enquiryCourse || name, software: m.software, modules: []
    };
  });

  var programmes = diplomaProgrammes.concat(crashProgrammes);

  function getProgramme(slug) {
    var all = window.SK.data.programmes;
    for (var i = 0; i < all.length; i++) if (all[i].slug === slug) return all[i];
    return undefined;
  }
  function programmesIn(id) {
    return window.SK.data.programmes.filter(function (p) { return p.kind === "diploma" && p.area === id; });
  }
  function divisionFor(p) {
    var dv = window.SK.data.divisions;
    for (var i = 0; i < dv.length; i++) if (dv[i].id === p.area) return dv[i];
    return undefined;
  }

  var learningMethod = [
    ["Simulator-based training", "Practise workplace responsibilities in a simulated working environment before you meet them on the job."],
    ["Hands-on software", "Build confidence with the software used in professional settings."],
    ["Projects", "Put knowledge to work through project-based learning."],
    ["Trainer guidance and mentoring", "Learn with expert trainers, individual attention and mentoring."],
    ["Flexible live training", "Choose online, offline or hybrid live training."],
    ["Career support", "Internship opportunities, career guidance and three-year interview support."]
  ];

  /* Real content slots. Leave empty until authentic material is available. */
  var testimonials = [];     // { name, programme, quote }
  var achievements = [];     // { title, detail }
  var faculty = [];          // { name, role, bio }
  var facilityImages = [];   // { src, alt, caption }

  /* Gallery: type is 'image' | 'video' | 'youtube' */
  var gallery = [
    /* To add a YouTube video, paste its link here (it plays inside the site):
       { type: "youtube", src: "https://youtu.be/VIDEO_ID", caption: "Video title" }, */
    {
      type: "image", src: "assets/gallery/industrial-visit-vizhinjam-group.jpg",
      alt: "SKELORA learners and trainers in safety vests and helmets at Vizhinjam International Sea Port",
      caption: "Logistics industrial visit, Vizhinjam International Sea Port"
    },
    { type: "video", src: "assets/gallery/skelora-reel.mp4", poster: "assets/gallery/skelora-reel-poster.jpg", caption: "SKELORA reel" },
    {
      type: "image", src: "assets/gallery/industrial-visit-vizhinjam-poster.jpg",
      alt: "Industrial Visit, Logistics: Vizhinjam International Sea Port", caption: "Industrial visit poster"
    }
  ];

  /* Hiring partners: groups of companies. logo = optional uploaded image URL; otherwise a built-in
     mark (js/data/logos.js) or a text wordmark is shown. Managed from the admin app. */
  var hiringPartners = [
    { id: "logistics", name: "Logistics & Supply Chain", sort: 1, companies: ["DHL", "Aramex", "DP World", "Maersk", "FedEx", "Blue Dart", "Delhivery", "GWC", "Al-Futtaim Logistics", "Agility Logistics"].map(function (n) { return { name: n }; }) },
    { id: "healthcare", name: "Hospitals & Healthcare", sort: 2, companies: ["Aster DM Healthcare", "Apollo Hospitals", "Fortis Healthcare", "NMC Healthcare", "Burjeel Holdings", "Mediclinic", "Saudi German Health", "Hamad Medical Corporation"].map(function (n) { return { name: n }; }) },
    { id: "accounting", name: "Accounting & Finance", sort: 3, companies: ["Deloitte", "PwC", "EY", "KPMG", "BDO", "Grant Thornton", "RSM", "Baker Tilly"].map(function (n) { return { name: n }; }) },
    { id: "office", name: "Office Administration & HR", sort: 4, companies: ["Lulu Group", "Al-Futtaim Group", "Landmark Group", "Emirates Group", "Qatar Airways", "Reliance Industries", "Tata Group"].map(function (n) { return { name: n }; }) }
  ];
  var stats = [];            // hidden until real, verifiable numbers exist

  var faqs = [
    { q: "Who can join SKELORA programmes?", a: "Eligibility depends on the programme. Several diplomas accept Plus Two and above, while the Post Graduate Diploma in Logistics & Supply Chain Management requires a degree. Each programme page lists its eligibility." },
    { q: "Are classes online or offline?", a: "SKELORA offers live training in online, offline and hybrid modes. Offline classes are held at Marthoma Building, TK Road, Thiruvalla." },
    { q: "How long are the programmes?", a: "Diploma programmes run from 3 months to 1 year depending on the programme. The duration of each crash course is confirmed on enquiry." },
    { q: "Do you guarantee a job?", a: "No. SKELORA offers internship opportunities, mentoring, career guidance and three-year interview support, but it does not promise employment." },
    { q: "Which certifications are available?", a: "Certification-related organisations in SKELORA\u2019s materials include NSDC, SAP, Zoho Books, Microsoft, Tally, QuickBooks, BESI and Nergy Vidhya. Availability varies by programme, so ask the admissions team which certification applies to yours." },
    { q: "How do I apply or ask a question?", a: "Submit the enquiry form, call 7736071200 or message SKELORA on WhatsApp. The team will contact you about programmes, eligibility and admission." }
  ];

  var levelRank = { "Plus Two": 1, "Degree": 2, "Postgraduate": 3 };
  function requiredLevel(p) {
    return p.eligibility && p.eligibility.indexOf("Plus Two") === 0 ? 1 : p.eligibility ? 2 : 1;
  }

  var admissionSteps = [
    ["Enquire", "Submit the enquiry form, call 7736071200 or message SKELORA on WhatsApp."],
    ["Talk to admissions", "The team explains programmes, eligibility, schedules and training modes."],
    ["Choose your programme", "Pick the programme and the online, offline or hybrid mode that suits you."],
    ["Complete admission", "Finish the admission formalities confirmed by the admissions team."],
    ["Start learning", "Begin simulator-based practical training with your trainers."]
  ];

  var feeInfo = {
    note: "Fee and batch details are shared by the admissions team when you enquire.",
    items: [] // { programme, fee }
  };

  var social = [
    { key: "youtube", label: "YouTube", href: "https://www.youtube.com/results?search_query=SKELORA+Institute+Thiruvalla" },
    { key: "instagram", label: "Instagram", href: contact.instagram },
    { key: "facebook", label: "Facebook", href: "" },
    { key: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/search/results/companies/?keywords=SKELORA%20Institute%20Thiruvalla" },
    { key: "whatsapp", label: "WhatsApp", href: contact.whatsapp },
    { key: "google", label: "Google", href: "https://share.google/glZHndvWcYzr7Dv9J" }
  ];

  var softwareShowcase = [
    { name: "Tally Prime" },
    { name: "Advanced Excel", logo: "assets/software/excel.svg" },
    { name: "MS Word", logo: "assets/software/word.svg" },
    { name: "Microsoft PowerPoint", logo: "assets/software/powerpoint.svg" },
    { name: "SAP MM", logo: "assets/software/sap.svg" },
    { name: "SAP FICO", logo: "assets/software/sap.svg" },
    { name: "Power BI", logo: "assets/software/powerbi.svg" }
  ];

  var simulatorShowcase = [
    { name: "ERP Simulators", icon: "network" },
    { name: "Logistics Simulators", icon: "truck" },
    { name: "Office Administration Simulators", icon: "briefcase" },
    { name: "HR & Management Simulators", icon: "users" },
    { name: "GCC VAT & Corporate Tax Simulators", icon: "landmark" }
  ];

  function coverFor(p) {
    if (p.image) return { image: p.image, label: p.name };
    if (p.kind === "diploma") return { image: "assets/covers/" + (p.area === "general" ? "office" : p.area) + ".jpg", label: p.name };
    var logos = {
      "tally-prime": "",
      "advanced-excel-power-bi": "assets/software/excel.svg",
      "sap-mm": "assets/software/sap.svg",
      "sap-fico": "assets/software/sap.svg",
      "zoho-books": "assets/software/zoho.svg"
    };
    var logo = logos[p.slug];
    return logo ? { logo: logo, label: p.name } : { label: p.name };
  }

  /* Hero banners (rotating). Shape mirrors the admin app's `banners` records. */
  var banners = [
    { src: "assets/banners/01-skelora-tv-ad.jpg", video: "assets/banners/skelora-tv-ad.mp4", fit: "contain", alt: "SKELORA TV advertisement: practical, job-oriented training in Thiruvalla" },
    { src: "assets/banners/02-career-focused-skill-based-training.jpg", fit: "contain", alt: "Career focused, skill based training in Logistics and Supply Chain Management, Office Administration and Accounting", href: "/courses" },
    { src: "assets/banners/03-full-practical-training.jpg", fit: "contain", alt: "Full practical training at SKELORA", href: "/courses" },
    { src: "assets/banners/04-career-focused-skill-training.jpg", fit: "contain", alt: "Career focused, skill based training at SKELORA", href: "/admissions" }
  ];

  /* ---------- Any file name works: photos dropped into assets/banners, assets/gallery and assets/facilities ----------
     js/data/assets-manifest.js (made by `npm run manifest`, and automatically by `npm run build`) lists those folders.
     Known built-in files keep their descriptions/links; every other file gets a caption made from its file name.
     Order: files starting with a number (01-, 02-) first, then the built-in ones, then the rest by name. */
  var A = window.SKELORA_ASSETS || null;
  function base(p) { return String(p).split("/").pop(); }
  function stem(p) { return base(p).replace(/\.[^.]+$/, ""); }
  function humanize(p) { var n = stem(p).replace(/^[0-9]+[-_. ]+/, "").replace(/[-_]+/g, " ").replace(/\s+/g, " ").trim(); return n ? n.charAt(0).toUpperCase() + n.slice(1) : "SKELORA"; }
  function numbered(p) { return /^[0-9]/.test(base(p)); }
  if (A && A.banners && A.banners.length) {
    var bmeta = {}; banners.forEach(function (b) { bmeta[b.src] = b; });
    var bfiles = A.banners, bnum = bfiles.filter(numbered), bknown = banners.map(function (b) { return b.src; }).filter(function (k) { return bfiles.indexOf(k) > -1 && bnum.indexOf(k) < 0; });
    var brest = bfiles.filter(function (f) { return bnum.indexOf(f) < 0 && bknown.indexOf(f) < 0; });
    banners = bnum.concat(bknown, brest).map(function (src) { return bmeta[src] || { src: src, alt: humanize(src) }; });
  }
  if (A && (A.gallery || A.galleryVideos)) {
    var gImgs = A.gallery || [], gVids = A.galleryVideos || [], used = {};
    gallery.forEach(function (g) { used[g.src] = 1; if (g.poster) used[g.poster] = 1; });
    var kept = gallery.filter(function (g) { return g.type === "image" ? gImgs.indexOf(g.src) > -1 : g.type === "video" ? gVids.indexOf(g.src) > -1 : true; });
    var extra = [];
    gVids.forEach(function (v) {
      if (used[v]) return; used[v] = 1;
      var po = gImgs.filter(function (f) { return stem(f).indexOf(stem(v)) === 0; })[0] || ""; if (po) used[po] = 1;
      extra.push({ type: "video", src: v, poster: po, caption: humanize(v) });
    });
    gImgs.forEach(function (f) { if (!used[f]) extra.push({ type: "image", src: f, alt: humanize(f), caption: humanize(f) }); });
    gallery = extra.filter(function (g) { return numbered(g.src); }).concat(kept, extra.filter(function (g) { return !numbered(g.src); }));
  }
  if (A && A.facilities && A.facilities.length) facilityImages = A.facilities.map(function (src) { return { src: src, alt: humanize(src), caption: humanize(src) }; });

  /* Blog + brochure. Add articles newest first. Block types:
     h2 | p | list | quote | image | video | youtube  (see README) */
  var articles = [
    {
      "slug": "why-logistics-matters-scope-opportunities-future",
      "title": "Why Logistics Matters: Scope, Opportunities and the Future of the Industry",
      "excerpt": "From phones to medicines, almost every product we use depends on logistics. The scope, the career paths and where the industry is heading.",
      "category": "Logistics",
      "date": "2026-12-21",
      "author": "Ananthu Shaji",
      "cover": {
        "src": "assets/covers/logistics.jpg",
        "alt": "Logistics team checking stock records in a warehouse"
      },
      "body": [
        {
          "type": "p",
          "text": "Think about the products we use every day. The mobile phone in our hands, the food we buy from supermarkets, the clothes we order online, and even the medicines available at pharmacies."
        },
        {
          "type": "p",
          "text": "Have you ever wondered how these products reach us?"
        },
        {
          "type": "p",
          "text": "Behind almost every product is a system of transportation, storage, inventory management, documentation, and distribution. This entire process is closely connected to logistics."
        },
        {
          "type": "p",
          "text": "Logistics is not simply about moving goods from one place to another. It is about making sure the right product reaches the right place, at the right time, in the right condition, and at the right cost."
        },
        {
          "type": "h2",
          "text": "Why Is Logistics Important?"
        },
        {
          "type": "p",
          "text": "Modern businesses depend heavily on efficient logistics operations. A delay in transportation, poor inventory planning, or incorrect documentation can affect an entire supply chain."
        },
        {
          "type": "p",
          "text": "Logistics helps businesses to:"
        },
        {
          "type": "list",
          "items": [
            "Ensure the smooth movement of goods.",
            "Maintain proper inventory levels.",
            "Reduce transportation and operational costs.",
            "Improve customer satisfaction.",
            "Support international trade and global business operations."
          ]
        },
        {
          "type": "p",
          "text": "From small retail businesses to multinational companies, logistics plays an important role in daily operations."
        },
        {
          "type": "h2",
          "text": "Scope of Logistics in Today's World"
        },
        {
          "type": "p",
          "text": "The logistics industry has expanded significantly with the growth of e-commerce, international trade, manufacturing, and technology."
        },
        {
          "type": "p",
          "text": "Some of the major areas within this industry include:"
        },
        {
          "type": "h2",
          "text": "1. Transportation Management"
        },
        {
          "type": "p",
          "text": "Planning and managing the movement of goods through road, rail, air, and sea transportation."
        },
        {
          "type": "h2",
          "text": "2. Warehouse Management"
        },
        {
          "type": "p",
          "text": "Managing storage, inventory, stock movements, picking, packing, and dispatch operations."
        },
        {
          "type": "h2",
          "text": "3. Supply Chain Management"
        },
        {
          "type": "p",
          "text": "Coordinating suppliers, manufacturers, distributors, and customers to ensure efficient business operations."
        },
        {
          "type": "h2",
          "text": "4. Freight Forwarding"
        },
        {
          "type": "p",
          "text": "Managing international cargo transportation, shipping arrangements, and related documentation."
        },
        {
          "type": "h2",
          "text": "5. Customs and Documentation"
        },
        {
          "type": "p",
          "text": "Handling import-export procedures, customs requirements, shipping documents, and compliance."
        },
        {
          "type": "h2",
          "text": "6. Logistics Technology"
        },
        {
          "type": "p",
          "text": "Working with ERP systems, warehouse management software, inventory tools, and digital supply chain platforms."
        },
        {
          "type": "h2",
          "text": "Career Opportunities in Logistics"
        },
        {
          "type": "p",
          "text": "One of the interesting aspects of logistics is the variety of career opportunities available across different sectors."
        },
        {
          "type": "p",
          "text": "Some potential career paths include:"
        },
        {
          "type": "list",
          "items": [
            "Logistics Executive",
            "Warehouse Executive",
            "Supply Chain Coordinator",
            "Inventory Controller",
            "Freight Forwarding Executive",
            "Shipping Documentation Executive",
            "Procurement Assistant",
            "Operations Coordinator",
            "Logistics Analyst"
          ]
        },
        {
          "type": "p",
          "text": "With experience, professional training, and additional qualifications, individuals can progress into supervisory and managerial positions."
        },
        {
          "type": "h2",
          "text": "Is Logistics a Good Career Choice?"
        },
        {
          "type": "p",
          "text": "Logistics can be a promising career option for individuals who are interested in business operations, coordination, management, and technology."
        },
        {
          "type": "p",
          "text": "However, entering this industry requires more than just knowing the terminology. Understanding documentation, transportation procedures, inventory management, ERP software, and actual operational workflows can make a meaningful difference."
        },
        {
          "type": "p",
          "text": "Practical exposure and continuous learning are important for building a career in this field."
        },
        {
          "type": "h2",
          "text": "Looking Ahead"
        },
        {
          "type": "p",
          "text": "As businesses become more connected globally, the importance of logistics will continue to grow. Automation, artificial intelligence, digital documentation, and smart warehouse systems are already changing the way logistics operations function."
        },
        {
          "type": "p",
          "text": "For students and aspiring professionals, this creates an opportunity to learn, adapt, and become part of an industry that supports almost every sector of the economy."
        },
        {
          "type": "quote",
          "text": "Logistics may happen behind the scenes, but it keeps the world moving."
        }
      ]
    },
    {
      "slug": "beyond-theory-why-practical-skills-matter",
      "title": "Beyond Theory: Why Practical Skills Matter in Modern Education",
      "excerpt": "Is theoretical knowledge alone enough to prepare someone for the workplace? Why learning by doing, supported by theory, makes the difference.",
      "category": "Practical learning",
      "date": "2026-12-20",
      "author": "Ananthu Shaji",
      "cover": {
        "src": "assets/banners/03-full-practical-training.jpg",
        "alt": "Full practical training at SKELORA"
      },
      "body": [
        {
          "type": "p",
          "text": "Education has always played an important role in shaping our future. The knowledge we gain through books, classrooms, and academic discussions gives us a strong foundation. But as industries continue to evolve, one important question deserves attention: Is theoretical knowledge alone enough to prepare someone for the workplace?"
        },
        {
          "type": "p",
          "text": "I believe the answer is no."
        },
        {
          "type": "p",
          "text": "Theory is important. It helps us understand concepts, processes, and the reasons behind different business operations. However, understanding something and actually knowing how to do it are two different things."
        },
        {
          "type": "p",
          "text": "For example, a student may understand the concept of inventory management from a textbook. But working with inventory records, handling stock movements, preparing documents, and using an actual ERP system gives that student a completely different level of understanding."
        },
        {
          "type": "p",
          "text": "This is where practical learning becomes important."
        },
        {
          "type": "h2",
          "text": "Learning by Doing"
        },
        {
          "type": "p",
          "text": "Practical training allows students to experience how things work beyond the classroom. Instead of simply reading about a process, they get an opportunity to perform it themselves."
        },
        {
          "type": "p",
          "text": "Whether it is logistics, accounting, office administration, or supply chain management, hands-on experience helps students develop confidence and problem-solving abilities."
        },
        {
          "type": "p",
          "text": "It also helps them understand the small challenges that cannot always be explained through theory alone."
        },
        {
          "type": "h2",
          "text": "Theory and Practical Knowledge Must Work Together"
        },
        {
          "type": "p",
          "text": "This does not mean theory should be ignored. In fact, practical knowledge becomes more meaningful when it is supported by a proper theoretical foundation."
        },
        {
          "type": "p",
          "text": "Students need to understand why a process is followed before learning how to execute it."
        },
        {
          "type": "p",
          "text": "The right approach is to combine both:"
        },
        {
          "type": "list",
          "items": [
            "Understand the concept through theory.",
            "Apply the knowledge through practical exercises.",
            "Work with industry-related software and tools.",
            "Learn how to handle real-world situations.",
            "Develop communication, analytical, and problem-solving skills."
          ]
        },
        {
          "type": "h2",
          "text": "Preparing Students for the Real World"
        },
        {
          "type": "p",
          "text": "The ultimate purpose of education should not be limited to completing a syllabus or obtaining a certificate. It should also prepare individuals to face professional responsibilities."
        },
        {
          "type": "p",
          "text": "Employers look for people who can understand their roles, adapt to new situations, work with technology, and contribute to an organisation."
        },
        {
          "type": "p",
          "text": "This is why practical exposure should become an essential part of modern education."
        },
        {
          "type": "p",
          "text": "At SKELORA, we believe that learning should go beyond understanding concepts. Students should also get opportunities to experience how those concepts are applied in professional environments."
        },
        {
          "type": "quote",
          "text": "Because knowing something is valuable, but knowing how to use that knowledge makes the difference."
        }
      ]
    }
  ];
  var brochure = { url: "", fileName: "SKELORA-Brochure.pdf" };

  /* Default editable site text (keys match the admin app's "Website Text" fields). */
  var siteText = {
    tagline: "A powerful Aura of Skills",
    hero_kicker: "Skills that employers hire for.",
    hero_title: "Practical Training for Real-World Careers in Thiruvalla",
    hero_highlight: "Thiruvalla",
    hero_lede: "At SKELORA, learning goes beyond theory. Gain hands-on experience through real-world work simulations, industry-relevant software and practical training designed to build the skills and confidence needed for today\u2019s workplace.",
    hero_cta: "Request a call back",
    hero_secondary: "WhatsApp",
    about_title: "About SKELORA.",
    about_lede: "A powerful Aura of Skills. A professional training institute in Thiruvalla, built around practical, job-oriented learning.",
    admissions_title: "Admissions.",
    admissions_lede: "How to join SKELORA, what each programme requires, and where to get fee and batch details.",
    footer_desc: "Job-oriented, simulator-based professional training in logistics, accounting and office administration, from Thiruvalla."
  };

  var announcements = []; // { id, message, linkLabel, linkHref }

  var routes = {
    "/": "index.html",
    "/about": "about.html",
    "/admissions": "admissions.html",
    "/certifications": "certifications.html",
    "/facilities": "facilities.html",
    "/gallery": "gallery.html",
    "/blog": "blog.html",
    "/testimonials": "testimonials.html",
    "/contact": "contact.html",
    "/enquire": "enquire.html",
    "/find-your-programme": "find-your-programme.html",
    "/courses": "courses/index.html",
    "/crash-courses": "crash-courses.html",
    "/privacy": "privacy.html",
    "/terms": "terms.html"
  };

  window.SK = window.SK || {};
  window.SK.data = {
    tagline: "A powerful Aura of Skills",
    contact: contact, categories: categories, courses: courses, crashCourses: crashCourses,
    enquiryCourses: enquiryCourses, benefits: benefits, certificationNames: certificationNames, certifications: certifications,
    trainees: trainees, divisions: divisions, programmes: programmes, diplomaProgrammes: diplomaProgrammes,
    learningMethod: learningMethod, testimonials: testimonials, achievements: achievements,
    faculty: faculty, facilityImages: facilityImages, gallery: gallery, hiringPartners: hiringPartners,
    stats: stats, faqs: faqs, levelRank: levelRank, admissionSteps: admissionSteps, feeInfo: feeInfo,
    social: social, softwareShowcase: softwareShowcase, simulatorShowcase: simulatorShowcase,
    banners: banners, articles: articles, brochure: brochure, siteText: siteText,
    announcements: announcements, routes: routes,
    slugify: slugify, getProgramme: getProgramme, programmesIn: programmesIn,
    divisionFor: divisionFor, coverFor: coverFor, requiredLevel: requiredLevel
  };
})();
