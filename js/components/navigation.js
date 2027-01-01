/* ==========================================================================
   SKELORA — navigation behaviour (navigation.js)
   Sticky header state, programmes mega menu, mobile drawer (native <dialog>),
   theme toggle and active-link marking. Port of shell.tsx + theme-toggle.tsx.
   ========================================================================== */
(function () {
  "use strict";
  var SK = (window.SK = window.SK || {});

  function setTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem("theme", t); } catch (e) { /* storage blocked */ }
    document.querySelectorAll("[data-theme-toggle]").forEach(function (b) {
      b.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
    });
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", "#8b1538");
  }

  function init() {
    var header = document.querySelector(".site-header");
    if (!header) return;

    /* scrolled state */
    var lastY = window.scrollY;
    var onScroll = function () {
      var y = window.scrollY, menuOpen = document.documentElement.classList.contains("no-scroll");
      header.classList.toggle("scrolled", y > 8);
      document.documentElement.classList.toggle("scrolled-far", y > 480);
      /* slide away while reading down, come back on the first upward scroll (never while the menu is open) */
      if (!menuOpen && Math.abs(y - lastY) > 6) header.classList.toggle("is-hidden", y > lastY && y > 240);
      lastY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    header.addEventListener("focusin", function () { header.classList.remove("is-hidden"); });

    /* theme */
    setTheme("light");
    

    /* mega menu */
    var btn = header.querySelector(".nav-mega-btn"), mega = header.querySelector(".mega"), closeTimer = null;
    function setMega(open) {
      if (!btn || !mega) return;
      mega.hidden = !open;
      btn.setAttribute("aria-expanded", String(open));
      header.classList.toggle("mega-open", open);
    }
    if (btn && mega) {
      btn.addEventListener("click", function () { setMega(mega.hidden); });
      btn.addEventListener("mouseenter", function () { clearTimeout(closeTimer); if (window.matchMedia("(hover: hover)").matches) setMega(true); });
      header.addEventListener("mouseleave", function () { closeTimer = setTimeout(function () { setMega(false); }, 160); });
      header.addEventListener("mouseenter", function () { clearTimeout(closeTimer); });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !mega.hidden) { setMega(false); btn.focus(); } });
      document.addEventListener("mousedown", function (e) { if (!mega.hidden && !header.contains(e.target)) setMega(false); });
      mega.addEventListener("click", function (e) { if (e.target.closest("a")) setMega(false); });
    }

    /* mobile drawer */
    var dlg = document.querySelector(".mobile-menu");
    if (dlg) {
      var open = function () {
        if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
        document.documentElement.classList.add("no-scroll");
      };
      var closing = false;
      var close = function () {
        if (closing || !dlg.open) return;
        closing = true;
        dlg.classList.add("is-closing");           /* fade out, then really close */
        setTimeout(function () {
          if (typeof dlg.close === "function") dlg.close(); else dlg.removeAttribute("open");
          dlg.classList.remove("is-closing");
          document.documentElement.classList.remove("no-scroll");
          closing = false;
        }, 280);
      };
      document.querySelectorAll("[data-mobile-open]").forEach(function (b) { b.addEventListener("click", open); });
      dlg.addEventListener("click", function (e) {
        if (e.target.closest("[data-mobile-close]") || e.target.closest("a") || e.target === dlg) close();
      });
      dlg.addEventListener("close", function () { document.documentElement.classList.remove("no-scroll"); });
    }
  }

  /* back to top button in the footer */
  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest("[data-to-top]");
    if (!t) return;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  });

  /* live India time on the home page campus block */
  function tickClock() {
    var t = document.querySelector("[data-clock-time]");
    if (!t) return;
    var now = new Date();
    t.textContent = now.toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" });
    var d = document.querySelector("[data-clock-date]");
    if (d) d.textContent = now.toLocaleDateString("en-GB", { timeZone: "Asia/Kolkata", day: "numeric", month: "long" });
  }
  if (!window.__SK_PRERENDER) setInterval(tickClock, 15000);

  /* active link: called on every route change (the header is rendered once) */
  function setActive(page) {
    var header = document.querySelector(".site-header");
    if (!header) return;
    header.querySelectorAll(".nav-active").forEach(function (l) { l.classList.remove("nav-active"); l.removeAttribute("aria-current"); });
    var map = { home: "home", about: "about", certifications: "certifications", facilities: "facilities", gallery: "gallery", blog: "blog", article: "blog", testimonials: "testimonials", contact: "contact" };
    var key = map[page];
    if (key) {
      var link = header.querySelector('[data-nav="' + key + '"]');
      if (link) { link.classList.add("nav-active"); link.setAttribute("aria-current", "page"); }
    }
    if (["courses", "crash", "category", "programme"].indexOf(page) > -1) {
      var pb = header.querySelector(".nav-mega-btn");
      if (pb) pb.classList.add("nav-active");
    }
  }

  SK.nav = { init: init, setTheme: setTheme, setActive: setActive };
})();
