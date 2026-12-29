#!/usr/bin/env bun
/**
 * generate-sitemap.ts — writes public/sitemap.xml from the live data modules.
 *
 * Destination pages (/destinations/<id>) and visa guides (/visa-guides/<id>)
 * are read from SEED_DESTINATIONS and VISA_GUIDES, so the sitemap follows the
 * data automatically whenever destinations or guides are added or removed.
 *
 * Run directly:  bun run scripts/generate-sitemap.ts
 * It also runs as the first step of `bun run build` (see package.json).
 */
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { SEED_DESTINATIONS } from "../src/lib/destinations";
import { VISA_GUIDES } from "../src/lib/visa-guides";

const SITE_URL = (process.env.SITE_URL || "https://globalmobilis.com").replace(/\/+$/, "");

// Public, indexable static pages. Account, dashboard, API and per-user routes
// (/login, /signup, /dashboard, /messages, /profile, /consultation, /survey,
// /rewards, /r/…, /api/…) are deliberately left out.
const STATIC_PATHS = [
  "/",
  "/destinations",
  "/destinations/compare",
  "/visa-guides",
  "/about",
  "/contact",
  "/features",
  "/premium",
  "/media",
  "/cost-of-living",
  "/translate",
  "/community",
  "/timeline",
];

const paths = [
  ...STATIC_PATHS,
  ...SEED_DESTINATIONS.map((d) => `/destinations/${d.id}`),
  ...VISA_GUIDES.map((g) => `/visa-guides/${g.id}`),
];

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...paths.map((p) => {
    const loc = `${SITE_URL}${p === "/" ? "/" : p}`;
    return `  <url>\n    <loc>${loc}</loc>\n  </url>`;
  }),
  "</urlset>",
  "",
].join("\n");

const outPath = join(import.meta.dir, "..", "public", "sitemap.xml");
writeFileSync(outPath, xml);
console.log(`sitemap.xml written: ${paths.length} URLs (${SEED_DESTINATIONS.length} destinations, ${VISA_GUIDES.length} visa guides)`);
