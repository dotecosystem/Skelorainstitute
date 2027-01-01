/* ==========================================================================
   SKELORA — local-search landing pages (landing.js)
   Plain, factual pages for the things people actually search for in Thiruvalla:
   practical training, logistics, accounting, office administration, SAP MM/FICO, simulators.
   Every statement here is something SKELORA really offers (taken from the site data) or general,
   verifiable background. No rankings, no placement numbers, no guarantees.
   ========================================================================== */
(function () {
  "use strict";
  var SK = (window.SK = window.SK || {});
  var D = SK.data, X = SK.ui, esc = X.esc, u = X.u, icon = X.icon, btn = X.btn;
  var LOC = "Marthoma Building, TK Road, Thiruvalla";
  function prog(slugs) { return slugs.map(function (s) { return D.getProgramme(s); }).filter(Boolean); }
  function area(a) { return D.programmes.filter(function (p) { return p.kind === "diploma" && p.area === a; }); }

  var NOJOB = { q: "Do you guarantee a job?", a: "No. SKELORA offers internship opportunities, mentoring, career guidance and three-year interview support, but it does not promise employment. Be careful with any institute that does." };
  var WHERE = { q: "Where is SKELORA in Thiruvalla?", a: "Offline classes are held at " + LOC + ", Kerala. Online and hybrid learning are also available, and you are welcome to visit before you decide." };
  var HOWCHOOSE = { q: "How do I choose a good institute?", a: "Ask to see the practice environment, find out exactly what you will do in class, check who answers your questions, and confirm what certification is awarded and by whom. Visit, compare two or three institutes, and speak to current learners." };

  var pages = {
    "practical-training-institute-thiruvalla": {
      link: "Practical training institute in Thiruvalla",
      title: "Practical Training in Thiruvalla: Simulators & Real Software | SKELORA",
      desc: "How SKELORA teaches: practice-first training in logistics, accounting, office admin and SAP at TK Road, Thiruvalla. Simulators, trainers, online and offline.",
      h1: "Practical training institute in Thiruvalla.",
      lede: "SKELORA is a skill-training institute at " + LOC + ". Learners practise real workplace tasks in simulators and industry software, with a trainer beside them, instead of only reading about the work.",
      intro: [
        "Many courses teach what a job involves. SKELORA is built around doing it. In class, learners work through logistics documentation, office administration tasks, accounting entries and ERP transactions inside simulators and professional software. A trainer explains, corrects and guides, and the theory is taught so that each task makes sense.",
        "Programmes run in online, offline and hybrid modes. Offline classes are held at our Thiruvalla centre on TK Road, so learners from Thiruvalla, Changanassery, Chengannur, Kozhencherry and the nearby towns can attend in person."
      ],
      practise: ["Logistics documentation and supply chain tasks in a simulator", "Accounting software used in workplaces, from Tally Prime to SAP FICO", "Office administration and HR workflows in simulators", "Advanced Excel, Power Query and Power BI for reporting and analysis"],
      suits: ["Students and graduates who want job-ready skills, not only a certificate", "Working people who want to move into logistics, accounts or administration", "Anyone who learns best by doing, with guidance when they get stuck"],
      programmes: function () { return D.programmes.filter(function (p) { return p.kind === "diploma"; }).slice(0, 4).concat(prog(["sap-mm", "sap-fico"])); },
      choose: ["Ask to see the practice environment. A live simulator or software session tells you more than a brochure.", "Ask what you will personally do in a typical class and how much of it is hands-on.", "Find out who answers your questions, and how quickly.", "Check what certification is actually awarded, and by which organisation. Avoid vague promises.", "Ask about placement honestly. No institute can guarantee a job. Look for specifics such as internships, mentoring and interview support.", "Visit the centre and talk to current or past learners before you pay."],
      faqs: [
        { q: "Is SKELORA the best institute in Thiruvalla?", a: "We would rather you judge for yourself than take our word for it. The right institute depends on your goal, budget and schedule. What we can say plainly is that our training is practice-first, uses simulators and professional software, and comes with trainer guidance and honest career support. Visit us, ask for a demonstration, and compare." },
        { q: "Which subjects can I learn at SKELORA?", a: "Logistics and supply chain management, accounting and finance, office administration and HR, plus professional crash courses such as Tally Prime, QuickBooks, Zoho Books, SAP MM, SAP FICO and Advanced Excel with Power BI." },
        { q: "Can I join online?", a: "Yes. SKELORA offers live training online, offline and in hybrid mode." }, NOJOB, WHERE]
    },

    "logistics-course-thiruvalla": {
      link: "Logistics course in Thiruvalla",
      title: "Logistics & Supply Chain Course in Thiruvalla | SKELORA",
      desc: "Logistics and supply chain diplomas in Thiruvalla with simulator-based logistics documentation and SAP MM practice. SKELORA, TK Road. Online and offline.",
      h1: "Logistics and supply chain course in Thiruvalla.",
      lede: "Diploma programmes in logistics, supply chain and warehouse management at " + LOC + ", with simulator training in logistics documentation and hands-on SAP MM practice.",
      intro: [
        "Logistics is how goods get from supplier to customer: transport, warehousing, inventory, documentation and coordination. Supply chain management joins those steps so that the right material is in the right place at the right time. It is a field where careful paperwork and system knowledge matter as much as theory.",
        "At SKELORA, logistics learners practise the work itself. Logistics documentation is rehearsed in a simulator, and procurement and inventory processes are practised in SAP MM, the materials management module used in many companies. The aim is that your first day in a logistics team is not your first time doing the task."
      ],
      practise: ["Logistics documentation in a dedicated simulator", "Procurement and inventory processes in SAP MM", "Warehouse, distribution and supply chain coordination tasks", "Reading and preparing the paperwork that moves a shipment"],
      suits: ["Plus Two students and graduates who want to enter logistics and supply chain", "Working professionals moving into logistics or warehouse operations", "Learners aiming at shipping, distribution or documentation roles"],
      programmes: function () { return area("logistics").concat(prog(["logistics-documentation-simulator-training", "sap-mm"])); },
      choose: ["Does the course let you practise logistics documentation, not just read about it?", "Is there hands-on ERP practice such as SAP MM for procurement and inventory?", "Is the eligibility clear? Several SKELORA diplomas accept Plus Two and above, while the Post Graduate Diploma needs a degree.", "Can you speak to a trainer about the syllabus before you enrol?"],
      faqs: [
        { q: "Who can join the logistics programmes?", a: "Eligibility depends on the programme. Several diplomas accept Plus Two and above. The Post Graduate Diploma in Logistics & Supply Chain Management requires a degree. Each programme page lists its eligibility." },
        { q: "How long is the logistics course?", a: "Diploma programmes run from 3 months to 1 year depending on the programme. The exact duration is shown on each programme page." },
        { q: "Is there a simulator for logistics documentation?", a: "Yes. SKELORA offers simulator training in logistics documentation so learners can practise the paperwork of real shipments before they meet it at work." },
        { q: "Why is SAP MM taught with logistics?", a: "SAP MM covers materials management, including procurement and inventory, which are core logistics and supply chain processes in many organisations." },
        NOJOB, WHERE]
    },

    "accounting-course-thiruvalla": {
      link: "Accounting course in Thiruvalla",
      title: "Accounting & Finance Course in Thiruvalla | SKELORA",
      desc: "Accounting and finance diplomas in Thiruvalla with hands-on Tally Prime, QuickBooks, Zoho Books, SAP FICO and GST/VAT practice at SKELORA, TK Road.",
      h1: "Accounting and finance course in Thiruvalla.",
      lede: "Diploma programmes in business, corporate and international accounting at " + LOC + ", with hands-on practice in the accounting software employers expect.",
      intro: [
        "Accounting is learnt properly only by posting entries, reconciling accounts and producing reports. That is how SKELORA teaches it. Alongside the concepts, learners work in accounting software and simulators so that vouchers, ledgers, tax returns and reports are familiar before the first job.",
        "Software coverage includes Tally Prime, QuickBooks, Zoho Books and SAP FICO, and there is simulator practice for GCC VAT and corporate tax return filing for learners aiming at roles linked to the Gulf."
      ],
      practise: ["Tally Prime, QuickBooks and Zoho Books for day-to-day accounting", "SAP FICO for financial accounting and controlling in an ERP", "GST, VAT and corporate tax return practice in simulators", "Advanced Excel, Power Query and Power BI for reporting"],
      suits: ["Commerce and non-commerce students who want practical accounting skills", "Graduates preparing for accounts and finance support roles", "Working professionals who need software skills for their current job"],
      programmes: function () { return area("accounting").concat(prog(["tally-prime", "quickbooks", "zoho-books", "sap-fico", "gst-vat-corporate-tax"])); },
      choose: ["Will you actually operate the software, or only watch a demonstration?", "Which software is covered, and is it the one employers in your target city use?", "Is tax practice included (GST, VAT, corporate tax), and in what form?", "What certification, if any, is awarded, and by which organisation?"],
      faqs: [
        { q: "Which accounting software will I learn?", a: "Tally Prime, QuickBooks, Zoho Books and SAP FICO are offered as professional courses, and the accounting diplomas include practice in the software used in workplaces. Confirm the exact software for your chosen programme with the admissions team." },
        { q: "Do I need a commerce background?", a: "Eligibility depends on the programme and is listed on each programme page. If you are unsure, call or message us and the team will advise." },
        { q: "Is there practice for GST, VAT and corporate tax?", a: "Yes. There is a programme on GST, VAT and corporate tax, and simulator practice for GCC VAT and corporate tax return filing." },
        { q: "Are certificates provided?", a: "Certification varies by programme and awarding organisation. Ask the admissions team what is awarded for the course you choose before you enrol." },
        NOJOB, WHERE]
    },

    "office-administration-course-thiruvalla": {
      link: "Office administration course in Thiruvalla",
      title: "Office Administration & HR Course in Thiruvalla | SKELORA",
      desc: "Professional diploma in office administration and management in Thiruvalla, with office and HR simulators, Advanced Excel, Power Query and Power BI. SKELORA, TK Road.",
      h1: "Office administration course in Thiruvalla.",
      lede: "A professional diploma in office administration and management at " + LOC + ", built around the everyday responsibilities of a modern workplace.",
      intro: [
        "An office runs on many small, accurate tasks: records, correspondence, scheduling, front-desk coordination, HR support and reporting. Doing them well is a skill, and it is best learnt by doing. SKELORA uses Office Administration and HR & Management simulators so that learners rehearse these workflows with guidance, rather than meeting them for the first time at work.",
        "Spreadsheet and reporting skills are part of the picture, so Advanced Excel, Power Query and Power BI are available as a professional crash course alongside the diploma."
      ],
      practise: ["Office administration workflows in a simulator", "HR and management tasks in a simulator", "Records, coordination and front-office responsibilities", "Advanced Excel, Power Query and Power BI for reports and dashboards"],
      suits: ["Students and graduates aiming at administration, front-office or HR support roles", "People returning to work who want current office skills", "Working staff who want to move into coordination or HR roles"],
      programmes: function () { return area("office").concat(prog(["advanced-excel-power-bi"])); },
      choose: ["Do you practise real office and HR workflows, or only study them?", "Are spreadsheet and reporting skills (Excel, Power BI) included?", "Is the training offered in a mode that fits your schedule: online, offline or hybrid?", "Can you meet the trainer and see the practice material first?"],
      faqs: [
        { q: "What does the office administration diploma cover?", a: "It is a professional diploma in office administration and management built around everyday workplace responsibilities. The programme page lists the duration, eligibility and modules." },
        { q: "Is HR covered?", a: "Yes. The programmes are listed under Office Administration & HR, and HR & Management simulators are used for practice." },
        { q: "Is Excel taught?", a: "Advanced Excel, Power Query and Power BI is offered as a professional crash course, useful for reporting and data handling in office and finance roles." },
        NOJOB, WHERE]
    },

    "sap-mm-fico-training-thiruvalla": {
      link: "SAP MM and FICO training in Thiruvalla",
      title: "SAP MM & SAP FICO Training in Thiruvalla | SKELORA",
      desc: "Simulator-based SAP MM (materials management) and SAP FICO (finance and controlling) training in Thiruvalla at SKELORA, TK Road. Online and offline.",
      h1: "SAP MM and SAP FICO training in Thiruvalla.",
      lede: "Practical SAP MM and SAP FICO training at " + LOC + ", with simulator-based ERP practice so learners work through real business transactions rather than only slides.",
      intro: [
        "SAP is an enterprise resource planning (ERP) system that many companies use to run purchasing, stores, finance and reporting in one place. Two of its most-asked-for modules are MM and FICO.",
        "SAP MM (Materials Management) covers procurement and inventory: raising purchase requests and orders, receiving goods, managing stock and verifying invoices. It suits learners aiming at logistics, supply chain, purchasing and stores roles. SAP FICO (Financial Accounting and Controlling) covers the general ledger, accounts payable and receivable, asset accounting and cost controlling. It suits learners aiming at accounts and finance roles.",
        "At SKELORA these are taught as practice-first courses. You work through transactions step by step with a trainer, so the screens and processes are familiar before an interview or a first project. SAP is a registered trademark of SAP SE; SKELORA is an independent training institute."
      ],
      practise: ["Procurement-to-payment and inventory flows (SAP MM)", "General ledger, payables, receivables and cost controlling (SAP FICO)", "Simulator-based ERP practice with trainer guidance", "Understanding how logistics and finance connect inside an ERP"],
      suits: ["Logistics and supply chain learners who want ERP skills (SAP MM)", "Accounting and finance learners who want ERP skills (SAP FICO)", "Graduates and professionals adding an ERP skill to their profile"],
      programmes: function () { return prog(["sap-mm", "sap-fico"]); },
      choose: ["Is it hands-on practice in a working environment, or slides only?", "Is the module relevant to the role you want: MM for logistics and purchasing, FICO for accounts and finance?", "Is it clear what certificate, if any, is awarded and by whom?", "Can you meet the trainer and see a sample session?"],
      faqs: [
        { q: "What is SAP MM?", a: "SAP MM stands for Materials Management. It handles procurement and inventory in SAP: purchasing, goods receipt, stock management and invoice verification." },
        { q: "What is SAP FICO?", a: "SAP FICO combines Financial Accounting (FI) and Controlling (CO). It covers the general ledger, accounts payable and receivable, asset accounting and cost control." },
        { q: "Should I choose MM or FICO?", a: "If you are drawn to logistics, purchasing or stores, SAP MM is the natural fit. If you are drawn to accounts and finance, SAP FICO is. The admissions team can help you decide." },
        { q: "Will I get an SAP certificate?", a: "Certification depends on the programme and the awarding organisation. Ask the admissions team what is awarded for the course you choose before you enrol." },
        { q: "Is SAP training available online?", a: "Yes. SKELORA offers live training online, offline and in hybrid mode." },
        NOJOB]
    },

    "simulator-based-training-thiruvalla": {
      link: "Simulator-based training in Thiruvalla",
      title: "Simulator-Based Practical Training in Thiruvalla | SKELORA",
      desc: "Learn by doing: SKELORA in Thiruvalla uses logistics, ERP, office, HR and GCC VAT simulators so learners practise real workplace tasks before their first job.",
      h1: "Simulator-based training in Thiruvalla.",
      lede: "At " + LOC + ", learners practise real workplace tasks inside simulators before they face them at work, with a trainer to guide and correct them.",
      intro: [
        "A simulator is a safe copy of a real workplace process. You enter the documents, post the transactions and file the returns, and mistakes teach you instead of costing a company money. It is the closest a classroom gets to experience.",
        "A simulator is rehearsal, not a job. It shortens the gap between knowing and doing, and it works best alongside software practice and a trainer who explains why each step matters. That is how SKELORA combines them."
      ],
      practise: null,
      suits: ["Learners who find lectures alone are not enough", "Career changers who need to see what the work really involves", "Students who want confidence before interviews and first jobs"],
      programmes: function () { return D.programmes.filter(function (p) { return p.kind === "diploma"; }).slice(0, 4); },
      choose: ["Is there a real simulator or practice environment you can see in action?", "Does the trainer review your work and explain mistakes?", "Is the simulator tied to a real skill, such as documentation, ERP transactions or tax returns?", "Are simulator hours part of the programme, or an optional extra?"],
      faqs: [
        { q: "What is simulator-based training?", a: "It means practising workplace tasks inside a realistic copy of the system or process, such as logistics paperwork, ERP transactions or tax returns, instead of only studying them." },
        { q: "Which simulators does SKELORA use?", a: "ERP, logistics, office administration, HR & management, and GCC VAT & corporate tax simulators." },
        { q: "Does a simulator replace real software?", a: "No. SKELORA combines simulator practice with hands-on work in industry software and trainer guidance." },
        NOJOB, WHERE]
    }
  };
  var order = ["practical-training-institute-thiruvalla", "logistics-course-thiruvalla", "accounting-course-thiruvalla", "office-administration-course-thiruvalla", "sap-mm-fico-training-thiruvalla", "simulator-based-training-thiruvalla"];

  function list(items) { return '<ul class="check-list">' + items.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>"; }
  function render(slug) {
    var c = pages[slug]; if (!c) return "";
    var progs = c.programmes ? c.programmes() : [];
    var practise = c.practise || D.simulatorShowcase.map(function (s) { return s.name; });
    var more = order.filter(function (s) { return s !== slug; }).map(function (s) { return '<li><a href="' + esc(u(s)) + '">' + esc(pages[s].link) + "</a></li>"; }).join("");
    return X.pageHead([{ label: "Training in Thiruvalla" }], c.h1, c.lede) +
      '<section class="section"><div class="wrap landing-grid"><div class="landing-copy" data-reveal>' + c.intro.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") + "</div>" +
      '<aside class="bt landing-aside" data-reveal><h2 class="h3">At a glance</h2><ul class="check-list"><li>Centre: ' + esc(LOC) + '</li><li>Online, offline and hybrid classes</li><li>Trainer-led, simulator and software practice</li><li>Internship opportunities and three-year interview support (not a job guarantee)</li></ul>' +
      '<div class="actions">' + btn(X.enquireUrl({ programme: c.link }), "Request a call back", "navy") + btn("tel:+91" + D.contact.phone, "Call " + X.phoneFmt(D.contact.phone), "line") + "</div></aside></div></section>" +
      (progs.length ? '<section class="section band-soft"><div class="wrap"><div class="section-head" data-reveal><p class="label">Programmes</p><h2 class="h2">Courses related to this.</h2></div>' + X.courseGrid(progs, 2) + "</div></section>" : "") +
      '<section class="section"><div class="wrap landing-two"><article class="bt" data-reveal><h2 class="h3">What you practise</h2>' + list(practise) + '</article><article class="bt" data-reveal><h2 class="h3">Who it suits</h2>' + list(c.suits) + "</article></div></section>" +
      '<section class="section band-soft"><div class="wrap"><article class="bt" data-reveal><p class="label">Choosing well</p><h2 class="h2">How to compare institutes in Thiruvalla.</h2>' + list(c.choose) + "</article></div></section>" +
      '<section class="section faq-section" aria-labelledby="faq-title"><div class="wrap"><article class="bt bt-faq" data-reveal><p class="label">Questions</p><h2 id="faq-title" class="h2">Frequently asked questions.</h2>' + X.faq(c.faqs) + "</article></div></section>" +
      '<section class="section"><div class="wrap" data-reveal><h2 class="h3">More about training at SKELORA</h2><ul class="footer-seo-list">' + more + '<li><a href="' + esc(u("courses/index.html")) + '">All programmes</a></li><li><a href="' + esc(u("admissions.html")) + '">Admissions</a></li></ul></div></section>' +
      X.ctaBand();
  }
  SK.pages = SK.pages || {};
  SK.pages.landing = function (ctx) { return render((ctx && ctx.slug) || ""); };
  SK.landing = { pages: pages, order: order, list: order.map(function (s) { return { slug: s, link: pages[s].link }; }), render: render };
})();
