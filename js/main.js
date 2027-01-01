/* ==========================================================================
   SKELORA — router, bootstrap + interactive behaviours (main.js)
   1. Wait for remote content (if Supabase is configured) with a timeout.
   2. Render the header, footer and follow/map blocks ONCE, then render the page for the
      current hash route (#/about, #/courses/tally-prime ...) on every navigation.
   3. Wire behaviours after every render: reveal-on-scroll, banner carousel, gallery
      lightbox, course filters, quiz, hiring tabs, flip cards and the enquiry form.
   ========================================================================== */
(function () {
  "use strict";
  var SK = (window.SK = window.SK || {});
  var D = SK.data, A = SK.api, X = SK.ui;
  var esc = X.esc, icon = X.icon;
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- reveal on scroll (stagger comes from --d inline styles) ---------- */
  var io = null;
  function observeReveal(root) {
    var nodes = (root || document).querySelectorAll("[data-reveal]:not(.in)");
    if (!nodes.length) return;
    if (reduced || typeof IntersectionObserver === "undefined") { nodes.forEach(function (n) { n.classList.add("in"); }); return; }
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    }
    nodes.forEach(function (n) { io.observe(n); });
  }
  SK.observeReveal = observeReveal;

  /* ---------- banner carousel (port of banner-carousel.tsx) ---------- */
  function initCarousel(root) {
    var slides = Array.prototype.slice.call(root.querySelectorAll(".banner-slide"));
    var dots = Array.prototype.slice.call(root.querySelectorAll("[data-banner-dot]"));
    var playBtn = root.querySelector("[data-banner-play]");
    var track = root.querySelector(".banner-track");
    var count = slides.length, index = 0, playing = !reduced, hold = false, timer = null;
    function load(i) {
      var vid = slides[i] && slides[i].querySelector("video[data-src]");
      if (vid) { vid.src = vid.getAttribute("data-src"); vid.removeAttribute("data-src"); vid.preload = "metadata"; }
      if (slides[i]) slides[i].querySelectorAll("source[data-srcset]").forEach(function (so) { so.setAttribute("srcset", so.getAttribute("data-srcset")); so.removeAttribute("data-srcset"); });
      var img = slides[i] && slides[i].querySelector("img[data-src]");
      if (img) { img.src = img.getAttribute("data-src"); img.removeAttribute("data-src"); }
    }
    function live() { track.setAttribute("aria-live", playing && !hold ? "off" : "polite"); }
    function schedule() {
      clearTimeout(timer);
      var v = slides[index] && slides[index].querySelector("video"), wait = 5500;
      /* a video slide plays to its end first (the "ended" event moves on; this timer is only a safety net) */
      if (v && isFinite(v.duration) && v.duration > 0) wait = v.duration * 1000 + 1500;
      else if (v) wait = 60000;
      if (count > 1 && playing && !hold) timer = setTimeout(function () { show(index + 1); }, wait);
    }
    function show(n) {
      index = (n + count) % count;
      slides.forEach(function (s, i) {
        var on = i === index;
        s.classList.toggle("is-active", on);
        if (on) s.removeAttribute("aria-hidden"); else s.setAttribute("aria-hidden", "true");
        var a = s.querySelector("a"); if (a) a.setAttribute("tabindex", on ? "0" : "-1");
      });
      dots.forEach(function (d, i) { if (i === index) d.setAttribute("aria-current", "true"); else d.removeAttribute("aria-current"); });
      load(index); load((index + 1) % count);
      syncSound();
      slides.forEach(function (s, i) { var vv = s.querySelector("video"); if (!vv) return; if (i === index && !reduced) { try { vv.currentTime = 0; var pr = vv.play(); if (pr && pr.catch) pr.catch(function () { /* autoplay blocked: poster stays */ }); } catch (e) { /* ignore */ } } else { try { vv.pause(); } catch (e) { /* ignore */ } } });
      schedule();
    }
    var soundBtn = root.querySelector("[data-banner-sound]");
    slides.forEach(function (sl, i) {
      var vv = sl.querySelector("video"); if (!vv) return;
      vv.addEventListener("ended", function () { if (i === index && playing) show(index + 1); });
    });
    function syncSound() {
      if (!soundBtn) return;
      var v = slides[index] && slides[index].querySelector("video");
      soundBtn.hidden = !v;
      slides.forEach(function (sl) { var vv = sl.querySelector("video"); if (vv && sl !== slides[index]) vv.muted = true; });
      if (!v) { soundBtn.setAttribute("aria-pressed", "false"); }
    }
    load(0);
    syncSound();
    var first = slides[0] && slides[0].querySelector("img"); if (first) first.setAttribute("fetchpriority", "high");
    if (count > 1) setTimeout(function () { load(1); }, 2500);
    if (playBtn && reduced) { playBtn.innerHTML = icon("play", 16); playBtn.setAttribute("aria-label", "Start banner rotation"); }
    /* double-click (or double-tap) anywhere on the banner goes to the next one */
    root.addEventListener("dblclick", function (e) {
      if (e.target.closest("[data-banner-sound]")) return;
      if (window.getSelection) window.getSelection().removeAllRanges();
      show(index + 1);
    });
    root.addEventListener("mouseleave", function () { hold = false; schedule(); live(); });
    root.addEventListener("focusin", function () { hold = true; clearTimeout(timer); live(); });
    root.addEventListener("focusout", function () { hold = false; schedule(); live(); });
    root.addEventListener("click", function (e) {
      var t;
      if ((t = e.target.closest("[data-banner-dot]"))) show(parseInt(t.getAttribute("data-banner-dot"), 10));
      else if (e.target.closest("[data-banner-sound]")) {
        var sv = slides[index] && slides[index].querySelector("video");
        if (sv) { sv.muted = !sv.muted; soundBtn.setAttribute("aria-pressed", String(!sv.muted)); soundBtn.setAttribute("aria-label", sv.muted ? "Turn video sound on" : "Turn video sound off"); soundBtn.innerHTML = icon(sv.muted ? "volume-x" : "volume-2", 18); }
      }
      else if (e.target.closest("[data-banner-next]")) show(index + 1);
      else if (e.target.closest("[data-banner-prev]")) show(index - 1);
      else if (e.target.closest("[data-banner-play]")) {
        playing = !playing;
        playBtn.innerHTML = icon(playing ? "pause" : "play", 16);
        playBtn.setAttribute("aria-label", playing ? "Pause banner rotation" : "Start banner rotation");
        schedule(); live();
      }
    });
    live(); show(0);
  }

  /* ---------- gallery lightbox + filters (port of gallery.tsx) ---------- */
  var lightbox = null;
  function ensureLightbox() {
    if (lightbox) return lightbox;
    lightbox = document.createElement("dialog");
    lightbox.className = "lightbox";
    lightbox.setAttribute("aria-label", "Gallery viewer");
    lightbox.innerHTML = '<button type="button" class="lb-close" aria-label="Close viewer">' + icon("x", 22) + '</button><button type="button" class="lb-nav lb-prev" aria-label="Previous">' + icon("chevron-left", 24) + '</button><button type="button" class="lb-nav lb-next" aria-label="Next">' + icon("chevron-right", 24) + '</button><div class="lb-body"></div><p class="lightbox-caption"></p>';
    document.body.appendChild(lightbox);
    function close() { if (lightbox.open) lightbox.close(); }
    lightbox.addEventListener("click", function (e) { if (e.target === lightbox || e.target.closest(".lb-close")) close(); });
    lightbox.addEventListener("close", function () { lightbox.querySelector(".lb-body").innerHTML = ""; });
    return lightbox;
  }
  var lbList = [], lbIndex = 0;
  function lbStep(n) { if (lbList.length > 1) openLightbox(lbList[(lbIndex + n + lbList.length) % lbList.length], lbList, (lbIndex + n + lbList.length) % lbList.length); }
  function openLightbox(item, list, idx) {
    var d = ensureLightbox(), body = d.querySelector(".lb-body");
    lbList = list || [item]; lbIndex = idx || 0;
    if (!d._nav) {
      d._nav = true;
      d.querySelector(".lb-prev").addEventListener("click", function () { lbStep(-1); });
      d.querySelector(".lb-next").addEventListener("click", function () { lbStep(1); });
      d.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") lbStep(-1); else if (e.key === "ArrowRight") lbStep(1); });
      var x0 = null;
      d.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
      d.addEventListener("touchend", function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 50) lbStep(dx < 0 ? 1 : -1); }, { passive: true });
    }
    d.querySelectorAll(".lb-nav").forEach(function (b) { b.hidden = lbList.length < 2; });
    if (item.type === "image") body.innerHTML = '<img src="' + esc(X.u(item.src)) + '" alt="' + esc(item.alt || item.caption) + '">';
    else if (item.type === "youtube") body.innerHTML = '<iframe title="' + esc(item.caption) + '" src="https://www.youtube-nocookie.com/embed/' + esc(X.youtubeId(item.src)) + '?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
    else body.innerHTML = '<video src="' + esc(X.u(item.src)) + '" controls autoplay playsinline></video>';
    var cap = d.querySelector(".lightbox-caption"); cap.textContent = "";
    var st = document.createElement("strong"); st.textContent = item.caption; cap.appendChild(st);
    if (item.description) { var ds = document.createElement("span"); ds.className = "lb-desc"; ds.textContent = item.description; cap.appendChild(ds); }
    if (lbList.length > 1) { var ct = document.createElement("span"); ct.className = "lb-count"; ct.textContent = (lbIndex + 1) + " / " + lbList.length; cap.appendChild(ct); }
    if (item.type === "youtube") { var yl = document.createElement("a"); yl.href = "https://www.youtube.com/watch?v=" + X.youtubeId(item.src); yl.target = "_blank"; yl.rel = "noopener noreferrer"; yl.className = "lb-yt"; yl.textContent = "Open on YouTube"; cap.appendChild(yl); }
    if (typeof d.showModal === "function") { if (!d.open) d.showModal(); } else d.setAttribute("open", "");
  }
  function bindGallery(grid, items) {
    grid._items = items;
    if (grid._bound) return;
    grid._bound = true;
    grid.addEventListener("click", function (e) {
      var t = e.target.closest(".gallery-tile"), i = t ? +t.getAttribute("data-gallery-index") : -1;
      if (t && grid._items[i]) openLightbox(grid._items[i], grid._items, i);
    });
  }
  function initGallery() {
    var results = document.getElementById("gallery-results");
    var homeGrid = document.querySelector("[data-gallery]");
    if (results) {
      var grid = results.querySelector("[data-gallery]");
      if (grid) bindGallery(grid, D.gallery);
      document.querySelectorAll("[data-gallery-filter]").forEach(function (b) {
        b.addEventListener("click", function () {
          var f = b.getAttribute("data-gallery-filter");
          document.querySelectorAll("[data-gallery-filter]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
          var items = D.gallery.filter(function (g) { return f === "all" || (f === "image" ? g.type === "image" : g.type !== "image"); });
          results.innerHTML = X.gallerySection(items);
          var g2 = results.querySelector("[data-gallery]"); if (g2) bindGallery(g2, items);
          observeReveal(results);
        });
      });
    } else if (homeGrid) {
      bindGallery(homeGrid, D.gallery.slice(0, 6));
    }
  }

  /* ---------- course filters ---------- */
  function initCourseFilters() {
    var out = document.getElementById("course-results");
    if (!out) return;
    document.querySelectorAll("[data-course-filter]").forEach(function (b) {
      b.addEventListener("click", function () {
        document.querySelectorAll("[data-course-filter]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        out.innerHTML = SK.render.courseResults(b.getAttribute("data-course-filter"));
        observeReveal(out);
      });
    });
  }

  /* ---------- feature cards: lift, press, click to invert (monochrome port of ColorCard) ---------- */
  function initCards() {
    document.addEventListener("click", function (e) {
      var c = e.target.closest("[data-cc]");
      if (!c) return;
      var on = c.getAttribute("aria-pressed") !== "true";
      c.setAttribute("aria-pressed", String(on));
      c.classList.remove("cc-pop"); void c.offsetWidth; c.classList.add("cc-pop");
    });
  }

  /* ---------- quiz ---------- */
  function initQuiz() {
    var form = document.querySelector("[data-quiz]");
    if (!form) return;
    var result = document.querySelector("[data-quiz-result]"), err = form.querySelector("[data-quiz-error]");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var fd = new FormData(form), answers = {}, ok = true;
      ["work", "task", "tool"].forEach(function (k) { if (fd.get(k)) answers[k] = fd.get(k); else ok = false; });
      var level = fd.get("level");
      if (!ok || !level) { err.textContent = "Please answer every question to see your programmes."; err.hidden = false; return; }
      err.hidden = true;
      result.innerHTML = SK.render.quizResult(answers, level);
      setTimeout(function () { result.focus(); }, 50);
      if (window.matchMedia("(max-width: 1000px)").matches) result.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    });
  }

  /* ---------- enquiry form (port of enquiry.tsx) ---------- */
  function tsRender(root) {
    var slots = root.querySelectorAll(".cf-turnstile-slot:empty");
    if (!slots.length) return;
    function go() { slots.forEach(function (s) { try { window.turnstile.render(s, { sitekey: s.getAttribute("data-ts-key"), theme: "dark" }); } catch (e) { /* ignore */ } }); }
    if (window.turnstile) return go();
    if (!document.getElementById("ts-api")) { var sc = document.createElement("script"); sc.id = "ts-api"; sc.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"; sc.async = true; sc.onload = go; document.head.appendChild(sc); }
    else setTimeout(function () { tsRender(root); }, 400);
  }
  function prepEnquiry(root) {
    root.querySelectorAll("[data-enquiry-form]").forEach(function (form) { form._openedAt = Date.now(); form._template = form.outerHTML; });
    tsRender(root);
  }
  function initEnquiry() {
    document.addEventListener("submit", function (e) {
      var form = e.target.closest("[data-enquiry-form]");
      if (!form) return;
      e.preventDefault();
      var fd = new FormData(form), v = {};
      ["name", "phone", "course", "mode", "message", "website"].forEach(function (k) { v[k] = String(fd.get(k) || ""); });
      v.turnstile = String(fd.get("cf-turnstile-response") || "");
      var errors = A.validateEnquiry(v), first = null;
      form.querySelectorAll(".form-field").forEach(function (f) {
        var input = f.querySelector("input,select,textarea"), p = f.querySelector(".field-error");
        if (!input) return;
        var msg = errors[input.name];
        p.textContent = msg || ""; p.hidden = !msg;
        input.setAttribute("aria-invalid", msg ? "true" : "false");
        if (msg) { input.setAttribute("aria-describedby", p.id); if (!first) first = input; } else input.removeAttribute("aria-describedby");
      });
      var fail = form.querySelector(".form-failure"); fail.hidden = true;
      if (first) { first.focus(); return; }
      if ((window.SKELORA_CONFIG || {}).turnstileSiteKey && !v.turnstile) { fail.textContent = "Please complete the security check above, then submit again."; fail.hidden = false; return; }
      var submit = form.querySelector('button[type="submit"]'), label = submit.querySelector(".btn-label");
      submit.disabled = true; label.textContent = "Sending enquiry\u2026";
      A.submitEnquiry(v, form._openedAt).then(function (res) {
        var host = form.parentNode, template = form._template, idPrefix = form.querySelector("input").id.split("-")[0];
        var panel = document.createElement("div");
        if (res.status === "saved") {
          panel.className = "success-panel"; panel.setAttribute("role", "status");
          panel.innerHTML = icon("check", 36) + '<h2 class="h3">Thank you. Your enquiry has been received.</h2><p>The SKELORA admissions team will contact you to discuss programmes, training modes and next steps.</p><button type="button" class="btn btn-line" data-enquiry-reset>Send another enquiry</button>';
        } else {
          var text = res.text, c = D.contact;
          panel.className = "success-panel fallback-panel"; panel.setAttribute("role", "status");
          panel.innerHTML = icon("message-circle", 36) + '<h2 class="h3">Your enquiry is ready to send.</h2><p>Online submission is not connected on this website yet, so nothing has been saved. Send these details to the admissions team on WhatsApp or by email and they will reply to you.</p>' +
            '<div class="actions"><a class="btn btn-navy" target="_blank" rel="noopener noreferrer" href="https://wa.me/91' + esc(c.phone) + "?text=" + encodeURIComponent(text) + '">Send on WhatsApp' + icon("arrow-up-right", 18) + '</a><a class="btn btn-line" href="mailto:' + esc(c.email) + "?subject=" + encodeURIComponent("New enquiry: " + v.course + " - " + v.name) + "&body=" + encodeURIComponent(text) + '">Send by email</a></div>' +
            '<button type="button" class="text-link as-button" data-enquiry-reset>Edit my details</button>';
        }
        host.replaceChild(panel, form);
        panel._template = template; panel._saved = res.status === "saved"; panel._idPrefix = idPrefix; panel._values = v;
        panel.focus && panel.setAttribute("tabindex", "-1"); panel.focus();
      }, function (err) {
        fail.textContent = err && err.message ? err.message : "Your enquiry could not be saved. Please try again."; fail.hidden = false;
        submit.disabled = false; label.textContent = "Submit enquiry"; try { if (window.turnstile) window.turnstile.reset(); } catch (e2) { /* ignore */ }
      });
    });
    document.addEventListener("click", function (e) {
      var r = e.target.closest("[data-enquiry-reset]");
      if (!r) return;
      var panel = r.closest(".success-panel");
      var tmp = document.createElement("div"); tmp.innerHTML = panel._template;
      var form = tmp.firstChild;
      panel.parentNode.replaceChild(form, panel);
      form._openedAt = Date.now(); form._template = panel._template; tsRender(form);
      if (!panel._saved && panel._values) { // keep what the visitor typed when they choose to edit
        Object.keys(panel._values).forEach(function (k) { var f = form.elements[k]; if (f && k !== "website") f.value = panel._values[k]; });
      }
      var firstInput = form.querySelector("input"); if (firstInput) firstInput.focus();
    });
  }

  /* ---------- analytics (optional, off unless an id is configured) ---------- */
  function initAnalytics() {
    var id = (window.SKELORA_CONFIG || {}).gaId;
    if (!/^G-[A-Z0-9]{4,}$/.test(id || "")) return;
    var s = document.createElement("script"); s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + id; document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date()); window.gtag("config", id);
  }


  /* ---------- programme flip cards ---------- */
  var flipCards = [];
  function setFlip(card, on) {
    card.classList.toggle("is-flipped", on);
    var f = card.querySelector("[data-flip-open]"); if (f) f.setAttribute("aria-expanded", String(on));
    var back = card.querySelector(".flip-back"); if (back) back.setAttribute("aria-hidden", String(!on));
  }
  function initFlip(root) {
    flipCards = Array.prototype.slice.call(root.querySelectorAll("[data-flip]"));
    flipCards.forEach(function (c) { setFlip(c, false); });
    root.addEventListener("click", function (e) {
      var o = e.target.closest("[data-flip-open]"), x = e.target.closest("[data-flip-close]");
      if (o) { var card = o.closest("[data-flip]"); flipCards.forEach(function (c) { setFlip(c, c === card); }); var l = card.querySelector(".flip-list a"); setTimeout(function () { if (l) l.focus({ preventScroll: true }); }, 500); }
      else if (x) { var cd = x.closest("[data-flip]"); setFlip(cd, false); var f = cd.querySelector("[data-flip-open]"); if (f) f.focus({ preventScroll: true }); }
    });
  }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") flipCards.forEach(function (c) { setFlip(c, false); }); });


  /* ---------- router ---------- */
  var PAGES = { "": "home", about: "about", admissions: "admissions", certifications: "certifications", facilities: "facilities", gallery: "gallery", blog: "blog",
    testimonials: "testimonials", contact: "contact", enquire: "enquire", "find-your-programme": "find", "crash-courses": "crash", privacy: "privacy", terms: "terms", courses: "courses" };
  var CATEGORY = { logistics: "logistics", accounting: "accounting", "office-administration": "office" };
  var TITLES = {
    home: "SKELORA | Best Practical Training Institute, Thiruvalla", about: "About SKELORA | Learning to Career Success", admissions: "Admissions | SKELORA",
    certifications: "Certification Offered | SKELORA", facilities: "Facilities & Classes | SKELORA Thiruvalla", gallery: "Photo & Video Gallery | SKELORA",
    blog: "Blog & Knowledge Hub | SKELORA", article: "Article | SKELORA", testimonials: "Trainee Testimonials | SKELORA", contact: "Contact SKELORA | Thiruvalla",
    enquire: "Admissions & Enquiries | SKELORA", find: "Find Your Programme | SKELORA", crash: "Professional Crash Courses | SKELORA", privacy: "Privacy Policy | SKELORA",
    terms: "Terms of Use | SKELORA", courses: "Courses | SKELORA Professional Training", category: "Programmes | SKELORA", programme: "Programme | SKELORA", notFound: "Page not found | SKELORA"
  };

  var PATHMODE = !!(window.SKELORA_CONFIG && window.SKELORA_CONFIG.pathRouting);
  function parseHash() {
    if (PATHMODE) return { path: decodeURIComponent((location.pathname || "").replace(/^\/+|\/+$/g, "")), query: new URLSearchParams((location.search || "").replace(/^\?/, "")) };
    var h = (location.hash || "").replace(/^#\/?/, ""), q = "", i = h.indexOf("?");
    if (i > -1) { q = h.slice(i + 1); h = h.slice(0, i); }
    h = h.replace(/\/+$/, "");
    return { path: h, query: new URLSearchParams(q) };
  }
  function resolve(path) {
    var seg = path.split("/").filter(Boolean).map(function (s) { try { return decodeURIComponent(s); } catch (e) { return s; } });
    var first = seg[0] || "";
    if (first === "courses" && seg.length === 2) return CATEGORY[seg[1]] ? { page: "category", ctx: { category: CATEGORY[seg[1]] } } : { page: "programme", ctx: { slug: seg[1] } };
    if (first === "blog" && seg.length === 2) return { page: "article", ctx: { slug: seg[1] } };
    if (seg.length === 1 && SK.landing && SK.landing.pages[first]) return { page: "landing", ctx: { slug: first } };
    if (seg.length > 1 || !Object.prototype.hasOwnProperty.call(PAGES, first)) return { page: "notFound", ctx: {} };
    return { page: PAGES[first], ctx: {} };
  }

  var mainEl = null, token = 0, lastPath = null;
  function after(main) {
    var car = main.querySelector("[data-carousel]"); if (car) initCarousel(car);
    var fl = main.querySelector(".flip-grid"); if (fl) initFlip(fl);
    prepEnquiry(main);
    initGallery(); initCourseFilters(); initQuiz(); initReader(main);
    observeReveal(main);
    initMotion(main);
  }

  /* Scroll-driven motion: headings and intro lines brighten word by word, and "Let's talk" grows into view. */
  var lit = [], talks = [], motionBound = false, motionQueued = false;
  function paintMotion() {
    motionQueued = false;
    var h = window.innerHeight;
    var atEnd = window.scrollY + h >= document.documentElement.scrollHeight - 4;
    function progress(el, from, to) { return atEnd ? 1 : Math.max(0, Math.min(1, (h * from - el.getBoundingClientRect().top) / (h * (from - to)))); }
    lit.forEach(function (x) {
      var n = Math.round(progress(x.el, 0.95, 0.55) * x.words.length);
      x.words.forEach(function (w, i) { w.classList.toggle("on", i < n); });
    });
    talks.forEach(function (el) {
      var p = progress(el, 1, 0.6);
      el.style.setProperty("--p", p.toFixed(3));
      if (p > 0.15) el.classList.add("go");
    });
  }
  function queueMotion() { if (!motionQueued) { motionQueued = true; window.requestAnimationFrame(paintMotion); } }
  function initMotion(root) {
    lit = []; talks = [];
    if (reduced) return;
    root.querySelectorAll(".section h2, .section .lede").forEach(function (el) {
      if (el.closest("a")) return;   /* card titles stay solid */
      var walker = document.createTreeWalker(el, 4), texts = [], node, words = [];
      while ((node = walker.nextNode())) texts.push(node);
      texts.forEach(function (t) {
        var frag = document.createDocumentFragment();
        t.nodeValue.split(/(\s+)/).forEach(function (part) {
          if (!part.trim()) { frag.appendChild(document.createTextNode(part)); return; }
          var span = document.createElement("span"); span.className = "lit"; span.textContent = part; words.push(span); frag.appendChild(span);
        });
        t.parentNode.replaceChild(frag, t);
      });
      if (words.length) lit.push({ el: el, words: words });
    });
    talks = Array.prototype.slice.call(root.querySelectorAll("[data-talk]"));
    talks.forEach(function (el) { el.classList.add("motion"); });
    if (!motionBound) { motionBound = true; window.addEventListener("scroll", queueMotion, { passive: true }); window.addEventListener("resize", queueMotion); }
    queueMotion();
  }
  /* Admin > Website text > "Change any other wording": one "old text => new text" per line. Text nodes only, never HTML. */
  function replaceText(root) {
    var raw = SK.data && SK.data.siteText && SK.data.siteText.replacements;
    if (!raw || !root) return;
    var pairs = String(raw).split(/\r?\n/).map(function (line) {
      var at = line.indexOf("=>");
      return at < 0 ? null : [line.slice(0, at).trim(), line.slice(at + 2).trim()];
    }).filter(function (p) { return p && p[0]; });
    var walker = document.createTreeWalker(root, 4), node;
    while ((node = walker.nextNode())) {
      var value = node.nodeValue;
      for (var i = 0; i < pairs.length; i++) value = value.split(pairs[i][0]).join(pairs[i][1]);
      if (value !== node.nodeValue) node.nodeValue = value;
    }
  }

  function route() {
    document.documentElement.classList.remove("reader-on");
    var r = parseHash(); SK.route = r;
    var res = resolve(r.path), my = ++token;
    if (SK.about) SK.about.destroy();
    document.title = TITLES[res.page] || TITLES.home;
    var PRE = !!window.__SK_PRERENDER;
    if (SK.nav) SK.nav.setActive(res.page);
    var fn = SK.pages[res.page] || SK.pages.notFound;
    return Promise.resolve().then(function () { return res.page === "notFound" ? fn() : fn(res.ctx); }).then(function (html) {
      if (my !== token) return;
      mainEl.innerHTML = html;
      replaceText(mainEl);
      var seo = SK.seo ? SK.seo.apply(res, r).catch(function () {}) : Promise.resolve();
      if (PRE) return seo.then(function () { window.__SK_READY = res.page; });
      if (r.path !== lastPath) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      lastPath = r.path;
      after(mainEl);
      if (res.page === "about" && SK.about) SK.about.init(mainEl);
      A.track("/" + r.path);
    }).catch(function (err) {
      if (my !== token) return;
      if (window.console) console.error(err);
      document.documentElement.classList.add("reveal-off");
      mainEl.innerHTML = '<div class="state-page"><div><h1 class="display">This page did not load.</h1><p class="lede">Something went wrong on our side. Try again, or return to the homepage.</p><div class="actions"><a class="btn btn-navy" href="' + X.u("index.html") + '">Go to homepage</a></div></div></div>';
    });
  }

  /* ---------- page change: fade the old page out, fade the new one in ---------- */
  function fadeTo(go) {
    var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm || !mainEl) { go(); return; }
    mainEl.classList.remove("page-enter");
    mainEl.classList.add("page-leave");
    setTimeout(function () {
      Promise.resolve(go()).then(function () {
        mainEl.classList.remove("page-leave");
        void mainEl.offsetWidth;
        mainEl.classList.add("page-enter");
        setTimeout(function () { mainEl.classList.remove("page-enter"); }, 500);
      });
    }, 170);
  }

  /* ---------- course panels: hover/focus opens one with CSS; a click or tap pins it open (click again to close) ---------- */
  document.addEventListener("click", function (e) {
    var xp = e.target.closest && e.target.closest("[data-xp]");
    if (!xp || e.target.closest("a")) return;
    var row = xp.parentNode;
    Array.prototype.forEach.call(row.children, function (c) { c.classList.toggle("is-open", c === xp && !xp.classList.contains("is-open")); });
  });

  /* ---------- article reader: the text is cut into book pages that you scroll through ---------- */
  var readerBound = false;
  function initReader(main) {
    var host = main.querySelector("[data-reader-body]");
    if (!host) return;
    var title = (main.querySelector(".bc-title") || {}).textContent || "";
    var src = host.innerHTML, lastW = 0, rt = null;
    document.documentElement.classList.add("reader-on");
    function paginate() {
      var limit = Math.max(340, Math.min(Math.round(window.innerHeight * 0.7), 620));
      host.classList.add("is-paged"); host.innerHTML = "";
      var tmp = document.createElement("div"); tmp.innerHTML = src;
      var nodes = Array.prototype.slice.call(tmp.children), pages = [], inner;
      function newPage() {
        var pg = document.createElement("section"); pg.className = "book-page";
        var inn = document.createElement("div"); inn.className = "book-inner"; inn.style.height = limit + "px"; inn.style.overflow = "hidden";
        pg.appendChild(inn); host.appendChild(pg); pages.push(pg); return inn;
      }
      inner = newPage();
      nodes.forEach(function (n) {
        inner.appendChild(n);
        if (inner.scrollHeight > limit + 1 && inner.children.length > 1) {
          inner.removeChild(n);
          var last = inner.lastElementChild, carry = null;
          if (last && last.classList.contains("art-h2") && inner.children.length > 1) { inner.removeChild(last); carry = last; }
          inner = newPage(); if (carry) inner.appendChild(carry); inner.appendChild(n);
        }
      });
      pages.forEach(function (pg, i) {
        var inn = pg.firstChild; inn.style.height = ""; inn.style.overflow = "";
        var run = document.createElement("span"); run.className = "book-run"; run.textContent = title; pg.insertBefore(run, inn);
        var no = document.createElement("span"); no.className = "book-no"; no.textContent = (i + 1) + " / " + pages.length; pg.appendChild(no);
      });
      lastW = host.clientWidth;
    }
    paginate();
    window.addEventListener("resize", function () {
      clearTimeout(rt);
      rt = setTimeout(function () { if (document.contains(host) && Math.abs(host.clientWidth - lastW) > 20) paginate(); }, 300);
    });
    if (!readerBound) {
      readerBound = true;
      window.addEventListener("scroll", function () {
        var r = document.querySelector("[data-reader]"), bar = document.querySelector(".reader-progress i");
        if (!r || !bar) return;
        var box = r.getBoundingClientRect(), total = box.height - window.innerHeight;
        bar.style.transform = "scaleX(" + Math.max(0, Math.min(1, total > 0 ? -box.top / total : 0)) + ")";
      }, { passive: true });
    }
  }

  /* ---------- boot ---------- */
  function boot() {
    mainEl = document.getElementById("main-content");
    return A.init().then(function () {
      document.getElementById("site-header").innerHTML = X.header();
      document.getElementById("site-bottom").innerHTML = X.followUs() + X.locationMap();
      document.getElementById("site-footer").innerHTML = X.footer();
      ["site-header", "site-bottom", "site-footer"].forEach(function (id) { replaceText(document.getElementById(id)); });
      SK.nav.init();
      var skip = document.querySelector(".skip-link");
      if (skip) skip.addEventListener("click", function (e) { e.preventDefault(); mainEl.focus({ preventScroll: false }); mainEl.scrollIntoView(); });
      if (PATHMODE) {
        /* old #/about style links (shared earlier) -> real URLs */
        var oh = (location.hash || "").match(/^#\/(.*)$/);
        if (oh && !window.__SK_PRERENDER) history.replaceState(null, "", "/" + oh[1].replace(/\/+$/, "").replace(/\.html$/, "") + (oh[1] ? "/" : ""));
        window.addEventListener("popstate", route);
        document.addEventListener("click", function (e) {
          if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
          var a = e.target.closest && e.target.closest("a[href]");
          if (!a || a.target || a.hasAttribute("download")) return;
          var h = a.getAttribute("href") || "";
          if (h.charAt(0) !== "/" || h.charAt(1) === "/" || /^\/(admin|api|assets|static)(\/|$)/.test(h) || /\.[a-z0-9]{2,5}(\?|$)/i.test(h)) return;
          e.preventDefault();
          if (h === location.pathname + location.search) { route(); return; }
          fadeTo(function () { history.pushState(null, "", h); return route(); });
        });
      } else {
        window.addEventListener("hashchange", route);
        document.addEventListener("click", function (e) {
          if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
          var a = e.target.closest && e.target.closest("a[href]");
          if (!a || a.target) return;
          var h = a.getAttribute("href") || "";
          if (h.indexOf("#/") !== 0 || h === location.hash) return;
          e.preventDefault();
          fadeTo(function () { location.hash = h; });
        });
      }
      return route();
    });
  }

  initCards(); initEnquiry(); initAnalytics();
  boot();
})();
