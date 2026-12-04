import { EleventyHtmlBasePlugin } from "@11ty/eleventy";
import { execFileSync } from "node:child_process";
import path from "node:path";
import icons from "./src/_data/icons.js";
import images from "./src/_data/images.js";

// BASE_PATH lets the same build run at the site root (local) and in a
// sub-folder (GitHub Pages). Absolute URLs in HTML (href, src) are rewritten
// by the HTML base plugin; scripts read window.BASE.
const base = (process.env.BASE_PATH || "").replace(/\/$/, "");

// Page folders per area. ONLY=<area> builds just that area (plus 404), so
// parallel work on one area cannot break another area's build.
const areas = {
  content: ["src/index.njk", "src/about-ambler-surgical/**", "src/repair-services/**", "src/free-lifetime-repair/**", "src/ambler-alliance/**", "src/sterilization-cleaning/**", "src/contact/**", "src/conditions-of-sale/**"],
  plp: ["src/browse-by-specialty/**", "src/browse-by-type/**", "src/product-lines/**", "src/search/**"],
  "pdp-cart": ["src/product/**", "src/checkout/cart/**", "src/quick-order/**"],
  checkout: ["src/checkout/index.njk", "src/checkout/onepage/**"],
  account: ["src/customer/**", "src/sales/**", "src/giftcard/**", "src/vault/**", "src/privacy-settings/**"],
};

export default function (config) {
  const only = process.env.ONLY;
  if (only) {
    if (!areas[only]) throw new Error(`ONLY must be one of ${Object.keys(areas).join(", ")}`);
    for (const [area, globs] of Object.entries(areas)) if (area !== only) globs.forEach((g) => config.ignores.add(g));
  }

  config.addPlugin(EleventyHtmlBasePlugin);
  config.addGlobalData("base", base);

  config.addPassthroughCopy({ "src/img": "img" });
  config.addPassthroughCopy({ "src/robots.txt": "robots.txt" });
  // Quick Order "Download Sample CSV" (SUR-863), linked relative to the page so it works in the Portal frame too.
  config.addPassthroughCopy({ "src/quick-order/sample-quick-order.csv": "quick-order/sample-quick-order.csv" });
  config.addPassthroughCopy({ "src/assets/js": "assets/js" });
  config.addPassthroughCopy({
    "node_modules/alpinejs/dist/cdn.min.js": "assets/js/vendor/alpine.min.js",
    "node_modules/@alpinejs/collapse/dist/cdn.min.js": "assets/js/vendor/alpine-collapse.min.js",
    "node_modules/@alpinejs/focus/dist/cdn.min.js": "assets/js/vendor/alpine-focus.min.js",
  });
  config.addWatchTarget("src/assets/css/");
  config.addWatchTarget("tailwind.config.js");

  // {% icon "search", "h-7 w-7" %}: a Figma icon layer from the sprite /assets/icons.svg
  // (built from src/_data/icons.js by src/assets/icons.svg.njk). Colour = currentColor.
  config.addShortcode("icon", (name, cls = "h-7 w-7", attrs = "") => {
    const i = icons[name];
    if (!i) throw new Error(`Unknown icon "${name}"`);
    return `<svg viewBox="${i.viewBox}" fill="none" class="shrink-0 ${cls}" aria-hidden="true" ${attrs}><use href="${base}/assets/icons.svg#${name}"></use></svg>`;
  });

  // {{ "c19e9704" | img }} → /img/c19e9704.jpg (a Figma image fill by hash8).
  config.addFilter("img", (key) => {
    if (typeof key === "string" && key.startsWith("/")) return key;
    const p = images[key];
    if (!p) throw new Error(`Unknown image "${key}"`);
    return p;
  });

  config.addFilter("money", (n) => Number(n).toLocaleString("en-US", { style: "currency", currency: "USD" }));
  config.addFilter("json", (v) => JSON.stringify(v));

  // Styleguide "All pages": every page of the prototype (collections.all) in groups for PMs, each group a tree of
  // its pages (a page under the page its address sits in). Pages with a designed second state get its link (states).
  const PAGE_GROUPS = [
    ["Home, search & quick order", (u) => ["/", "/search/", "/quick-order/", "/cross-reference-system/", "/404.html"].includes(u)],
    ["About Ambler", (u) => /^\/(about-ambler-surgical|ambler-alliance|meeting-schedule|conditions-of-sale|contact|privacy-settings)\//.test(u), ["/about-ambler-surgical/"]],
    ["Browse by Specialty", (u) => u.startsWith("/browse-by-specialty/")],
    ["Browse by Type", (u) => u.startsWith("/browse-by-type/")],
    ["Product Lines", (u) => u.startsWith("/product-lines/")],
    ["Product pages", (u) => u.startsWith("/product/")],
    ["Sterilization Products", (u) => u.startsWith("/sterilization-cleaning/")],
    ["Repair Services", (u) => /^\/(repair-services|free-lifetime-repair|requestform)\//.test(u), ["/repair-services/"]],
    ["Cart & checkout", (u) => u.startsWith("/checkout/"), ["/checkout/cart/", "/checkout/", "/checkout/onepage/success/"]],
    ["My Account", (u) => /^\/(customer|sales|vault|giftcard)\//.test(u), ["/customer/account/login/", "/customer/account/create/", "/customer/account/"]],
  ];
  const PAGE_STATES = {
    "/sales/order/history/": [{ label: "Empty state", href: "/sales/order/history/?empty" }],
    "/customer/address/": [{ label: "Empty state", href: "/customer/address/?empty" }],
    "/meeting-schedule/": [{ label: "Empty state", href: "/meeting-schedule/?empty" }],
  };
  config.addFilter("pageGroups", (all) => {
    const pages = all
      .filter((p) => p.url && p.url !== "/styleguide/" && !p.url.startsWith("/zz"))
      .map((p) => {
        const pr = p.url.startsWith("/product/") && p.data.product;
        const title = p.url === "/404.html" ? "Page Not Found (404)" : p.url === "/" ? "Home" : pr ? (pr.sku ? `${pr.name} (${pr.sku})` : pr.name) : String(p.data.title || p.url);
        return { url: p.url, title, states: PAGE_STATES[p.url] || [] };
      });
    const depth = (u) => u.split("/").filter(Boolean).length;
    // lead: pages that open their group, in this order; the rest by title.
    const rank = (lead, u) => (lead.includes(u) ? lead.indexOf(u) : lead.length);
    return PAGE_GROUPS.map(([name, test, lead = []]) => {
      const items = pages.filter((p) => test(p.url)).map((p) => ({ ...p, children: [] }));
      if (!items.length) return null;
      // A tree by address: each page sits under the nearest page whose address starts its own
      // (/repair-services/lens-repair/ under /repair-services/).
      const roots = [];
      for (const p of items) {
        const parent = items
          .filter((q) => q !== p && q.url !== "/" && p.url.startsWith(q.url) && q.url.endsWith("/"))
          .sort((x, y) => depth(y.url) - depth(x.url))[0];
        (parent ? parent.children : roots).push(p);
      }
      const order = (list) => {
        list.sort((x, y) => rank(lead, x.url) - rank(lead, y.url) || x.title.localeCompare(y.title));
        list.forEach((p) => order(p.children));
        return list;
      };
      return { name, count: items.length, pages: order(roots) };
    }).filter(Boolean);
  });
  config.addFilter("find", (arr, key, value) => (arr || []).find((x) => x[key] === value));
  config.addFilter("where", (arr, key, value) => (arr || []).filter((x) => (Array.isArray(x[key]) ? x[key].includes(value) : x[key] === value)));

  // {{ caller() | code | safe }} (styleguide examples): rendered markup as a readable, escaped snippet.
  // Sprite icons go back to the {% icon %} shortcode, data-figma and blank lines go, and the lines are
  // re-indented by tag depth (macros print their markup from column 0).
  const voidTags = /^(area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)$/i;
  config.addFilter("code", (html) => {
    let depth = 0;
    return String(html)
      .replace(/<svg viewBox="[^"]*" fill="none" class="shrink-0 ?([^"]*)" aria-hidden="true" ?[^>]*><use href="[^"]*icons\.svg#([^"]+)"><\/use><\/svg>/g,
        (_, cls, name) => `{% icon "${name}"${cls && cls !== "h-7 w-7" ? `, "${cls}"` : ""} %}`)
      .replace(/ data-figma="[^"]*"/g, "")
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean)
      .map((l) => {
        let open = 0, close = 0;
        for (const [, slash, name, selfClose] of l.matchAll(/<(\/?)([a-zA-Z][\w-]*)[^>]*?(\/?)>/g)) {
          if (slash) close++;
          else if (!voidTags.test(name) && !selfClose) open++;
        }
        const leading = (l.match(/^(<\/[^>]+>\s*)+/)?.[0].match(/<\//g) || []).length;
        const indent = Math.max(0, depth - leading);
        depth = Math.max(0, depth + open - close);
        return "  ".repeat(indent) + l;
      })
      .join("\n")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  });

  // Compile Tailwind after every build into the output folder.
  // `directories.output` honours --output; `dir.output` is the config default.
  config.on("eleventy.after", ({ dir, directories }) => {
    const out = path.join(directories?.output ?? dir.output, "assets/css/app.css");
    execFileSync(path.resolve("node_modules/.bin/tailwindcss"), ["-i", "src/assets/css/app.css", "-o", out, "--minify"], { stdio: "pipe" });
  });

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    pathPrefix: base ? `${base}/` : "/",
    templateFormats: ["njk", "md", "html"],
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
}
