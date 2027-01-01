// Pre-renders every route of the built site to real static HTML (dist/<route>/index.html) with its own
// <title>, description, canonical, Open Graph tags and JSON-LD, so search engines read real content at real URLs.
// It runs the site's own code in jsdom (the same renderers the browser uses), so there is nothing to keep in sync.
// Also writes sitemap.xml, robots.txt and 404.html. Called by scripts/build.mjs.
import fs from "node:fs"; import path from "node:path"; import http from "node:http";
import { JSDOM, VirtualConsole, ResourceLoader } from "jsdom";

const TYPES = { ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".avif": "image/avif", ".svg": "image/svg+xml", ".json": "application/json", ".ico": "image/x-icon" };

export async function prerender({ dist, siteUrl, log = console.log }) {
  const site = siteUrl.replace(/\/+$/, "");
  const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
  const srv = http.createServer((q, r) => {
    const p = decodeURIComponent(q.url.split("?")[0]), f = path.join(dist, p);
    if (path.extname(p) && f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) { r.writeHead(200, { "content-type": TYPES[path.extname(p)] || "application/octet-stream" }); fs.createReadStream(f).pipe(r); }
    else { r.writeHead(200, { "content-type": "text/html" }); r.end(template); }   // every route boots the same shell
  });
  await new Promise((res) => srv.listen(0, "127.0.0.1", res));
  const origin = "http://127.0.0.1:" + srv.address().port;

  // one real network fetch per URL for the whole run (Supabase content), replayed to every route
  const memo = new Map();
  const sharedFetch = (url, opts = {}) => {
    const k = (opts.method || "GET") + " " + url;
    if (!memo.has(k)) memo.set(k, (async () => { const { signal, ...o } = opts; const res = await fetch(url, { ...o, signal: AbortSignal.timeout(12000) }); return { status: res.status, headers: [...res.headers], text: await res.text() }; })());
    return memo.get(k).then((m) => new Response(m.text, { status: m.status, headers: m.headers }));
  };
  class Loader extends ResourceLoader { fetch(url, o) { return url.startsWith(origin) ? super.fetch(url, o) : null; } }

  async function render(route) {
    const vc = new VirtualConsole(); const errs = []; vc.on("jsdomError", (e) => errs.push(String(e && e.message || e)));
    const dom = await JSDOM.fromURL(origin + route, { runScripts: "dangerously", resources: new Loader(), pretendToBeVisual: true, virtualConsole: vc,
      beforeParse(w) {
        w.__SK_PRERENDER = true; w.scrollTo = () => {}; w.fetch = sharedFetch; w.AbortController = AbortController;
        w.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} }; w.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
        w.matchMedia = w.matchMedia || ((q) => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }));
      } });
    const w = dom.window, t0 = Date.now();
    while (!w.__SK_READY && Date.now() - t0 < 30000) await new Promise((r) => setTimeout(r, 40));
    if (!w.__SK_READY) { w.close(); throw new Error("prerender timed out for " + route + (errs.length ? " | " + errs[0] : "")); }
    return { dom, page: w.__SK_READY, errs };
  }
  const serialize = (dom, robotsNoindex) => {
    const d = dom.window.document; d.documentElement.classList.remove("js");
    if (!d.documentElement.getAttribute("class")) d.documentElement.removeAttribute("class");
    if (robotsNoindex) { let m = d.head.querySelector('meta[name="robots"]'); if (!m) { m = d.createElement("meta"); m.setAttribute("name", "robots"); d.head.appendChild(m); } m.setAttribute("content", "noindex,follow"); }
    return "<!doctype html>" + d.documentElement.outerHTML;
  };

  // 1) discover routes from the live data (built-in + admin-managed courses and articles)
  const probe = await render("/");
  const SKw = probe.dom.window.SK;
  const fixed = ["", "about", "admissions", "certifications", "facilities", "gallery", "blog", "testimonials", "contact", "enquire", "find-your-programme", "crash-courses", "courses", "privacy", "terms", "courses/logistics", "courses/accounting", "courses/office-administration"];
  const landing = SKw.landing.order.slice();
  const progs = SKw.data.programmes.map((p) => "courses/" + p.slug);
  const arts = (await SKw.api.getArticles()).map((a) => "blog/" + a.slug);
  const routes = [...new Set([...fixed, ...landing, ...progs, ...arts])];
  log("prerender: " + routes.length + " routes (" + progs.length + " programmes, " + arts.length + " articles)");
  probe.dom.window.close();

  // 2) render + write
  const out = [], noidx = new Set();
  for (const r of routes) {
    const { dom, page, errs } = await render("/" + (r ? r + "/" : ""));
    if (page === "notFound") throw new Error("route rendered as notFound: /" + r);
    const html = serialize(dom, false);
    const noindex = /<meta name="robots" content="[^"]*noindex/.test(html);
    if (noindex) noidx.add(r);
    if (!/<h1[\s>]/.test(html) || (!noindex && !/rel="canonical"/.test(html)) || !/application\/ld\+json/.test(html)) throw new Error("prerendered page is missing h1/canonical/JSON-LD: /" + r);
    const file = r ? path.join(dist, r, "index.html") : path.join(dist, "index.html");
    fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, html);
    out.push(r); dom.window.close();
    if (errs.length) log("  note (" + r + "): " + errs[0].slice(0, 120));
  }
  srv.close();

  // 3) 404 shell: still boots the app (so a course added in the admin after the last build works), but is never indexed
  fs.writeFileSync(path.join(dist, "404.html"), template.replace("</head>", '<meta name="robots" content="noindex"></head>'));

  // 4) sitemap + robots
  const today = new Date().toISOString().slice(0, 10);
  const pr = (r) => (r === "" ? "1.0" : landing.includes(r) ? "0.9" : /^courses\//.test(r) ? "0.8" : /^(privacy|terms|enquire)$/.test(r) ? "0.3" : "0.7");
  fs.writeFileSync(path.join(dist, "sitemap.xml"), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    out.filter((r) => !noidx.has(r)).map((r) => "  <url><loc>" + site + "/" + (r ? r + "/" : "") + "</loc><lastmod>" + today + "</lastmod><priority>" + pr(r) + "</priority></url>").join("\n") + "\n</urlset>\n");
  fs.writeFileSync(path.join(dist, "robots.txt"), "User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /api/\n\nSitemap: " + site + "/sitemap.xml\n");
  log("prerender ok: " + out.length + " pages (" + noidx.size + " set to noindex and left out of the sitemap) + sitemap.xml + robots.txt + 404.html");
  return out;
}
