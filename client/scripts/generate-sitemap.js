/**
 * Generates sitemap.xml before each build.
 *
 * Static pages are always included. Faculty profile URLs are added by reading
 * the public faculty API. If the API is unreachable, the static pages are still
 * written so the build never fails because of the sitemap.
 *
 * API base URL comes from REACT_APP_API_BASE (the same variable the app uses),
 * e.g. https://your-backend.vercel.app/api
 */
const fs = require('fs');
const path = require('path');

const SITE_URL = (process.env.SITE_URL || 'https://vitap-faculty-ranker.vercel.app').replace(/\/$/, '');
const API_BASE = (process.env.REACT_APP_API_BASE || 'https://faculty-ranker-iu1g.vercel.app/api').replace(/\/$/, '');
const PAGE_SIZE = 500;

const today = new Date().toISOString().slice(0, 10);

const staticPages = [
  { path: '/facultyList', changefreq: 'daily', priority: '1.0' },
  { path: '/directory', changefreq: 'weekly', priority: '0.8' },
  { path: '/about', changefreq: 'monthly', priority: '0.5' },
];

const escapeXml = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

async function fetchFacultyIds() {
  const ids = [];
  let page = 1;
  let totalPages = 1;
  do {
    const res = await fetch(`${API_BASE}/faculty/all?page=${page}&limit=${PAGE_SIZE}`, {
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) throw new Error(`API responded with ${res.status}`);
    const data = await res.json();
    (data.faculty || []).forEach((f) => f && f._id && ids.push(String(f._id)));
    totalPages = data.totalPages || 1;
    page += 1;
  } while (page <= totalPages);
  return ids;
}

function buildXml(facultyIds) {
  const urls = [
    ...staticPages.map(
      (p) =>
        `  <url>\n    <loc>${escapeXml(SITE_URL + p.path)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${p.changefreq}</changefreq>\n    <priority>${p.priority}</priority>\n  </url>`
    ),
    ...facultyIds.map(
      (id) =>
        `  <url>\n    <loc>${escapeXml(`${SITE_URL}/faculty/${id}`)}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.6</priority>\n  </url>`
    ),
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

async function main() {
  const publicDir = path.join(__dirname, '..', 'public');
  // /sitemap.xml is redirected to /sitemaps/sitemap.xml in vercel.json, so keep both in sync.
  const targets = [
    path.join(publicDir, 'sitemap.xml'),
    path.join(publicDir, 'sitemaps', 'sitemap.xml'),
  ];

  let ids = [];
  try {
    ids = await fetchFacultyIds();
    console.log(`[sitemap] ${ids.length} faculty profiles from ${API_BASE}`);
  } catch (err) {
    if (targets.every((file) => fs.existsSync(file))) {
      console.warn(`[sitemap] Could not load faculty list (${err.message}). Keeping existing sitemap files.`);
      return;
    }
    console.warn(`[sitemap] Could not load faculty list (${err.message}). Writing static pages only.`);
  }

  const xml = buildXml(ids);
  targets.forEach((file) => {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, xml);
  });
  console.log(`[sitemap] wrote ${targets.length} files`);
}

main().catch((err) => {
  // Never block the build on sitemap generation.
  console.warn('[sitemap] unexpected error:', err);
});
