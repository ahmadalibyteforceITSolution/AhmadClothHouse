const fs = require('fs');

const BASE_URL = 'https://ahmad-cloths.vercel.app';
const TODAY = new Date().toISOString().slice(0, 10);

// 1. Extract real products from src/constants/winterCatalog.js
const pFile = fs.existsSync('src/constants/winterCatalog.js')
  ? 'src/constants/winterCatalog.js'
  : 'src/constants/products.js';
const pText = fs.readFileSync(pFile, 'utf8');
const productIds = [];
const pSet = new Set();
let m;
const rawProdRegex = /\{\s*b:\s*['"]([^'"]+)['"],\s*c:\s*['"][^'"]+['"],\s*s:\s*['"]([^'"]+)['"]/g;
while ((m = rawProdRegex.exec(pText)) !== null) {
  const id = `${m[1].toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${m[2].toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  if (!pSet.has(id)) {
    pSet.add(id);
    productIds.push(id);
  }
}

// 2. Extract real blogs from src/data/blogs.js
const bText = fs.readFileSync('src/data/blogs.js', 'utf8');
const bSlugRegex = /slug:\s*['"]([^'"]+)['"]/g;
const blogSlugs = [];
const bSet = new Set();
while ((m = bSlugRegex.exec(bText)) !== null) {
  const slug = m[1];
  if (!bSet.has(slug)) {
    bSet.add(slug);
    blogSlugs.push(slug);
  }
}

// 3. Assemble strictly indexable, canonical, high-value URLs (no query pagination, no thin doorway pages)
const entries = [];
const seenUrls = new Set();

function addUrl(urlPath, lastmod = TODAY, changefreq = 'weekly', priority = '0.80') {
  const normalized = urlPath === '/' ? '/' : urlPath.replace(/\/+$/, '');
  const fullUrl = normalized.startsWith('http')
    ? normalized
    : `${BASE_URL}${normalized.startsWith('/') ? '' : '/'}${normalized}`;
  if (seenUrls.has(fullUrl)) return;
  seenUrls.add(fullUrl);
  entries.push({ loc: fullUrl, lastmod, changefreq, priority });
}

// Core indexable pages
addUrl('/', TODAY, 'daily', '1.00');
addUrl('/shop', TODAY, 'daily', '0.95');
addUrl('/blog', TODAY, 'daily', '0.90');
addUrl('/about', TODAY, 'monthly', '0.75');
addUrl('/contact', TODAY, 'monthly', '0.75');
addUrl('/privacy', TODAY, 'yearly', '0.30');
addUrl('/terms', TODAY, 'yearly', '0.30');
addUrl('/cookies', TODAY, 'yearly', '0.20');

// Active Winter Collection 2026 Brand & Category Shop pages (verified against winterCatalog.js)
const shopCategories = [
  'Saya',
  'Maria.B',
  'Sana%20Safinaz',
  'Khaddar',
  'Velvet',
  'Sale',
  'Unstitched'
];
for (const cat of shopCategories) {
  addUrl(`/shop/${cat}`, TODAY, 'daily', '0.92');
}

// All Real Products (107 authentic Winter 2026 suits)
for (const id of productIds) {
  addUrl(`/product/${id}`, TODAY, 'weekly', '0.90');
}

// All Real Blog Articles
for (const slug of blogSlugs) {
  addUrl(`/blog/${slug}`, TODAY, 'weekly', '0.78');
}

// Generate XML content
let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
          http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">

  <!--
    ════════════════════════════════════════════════════════
      Ahmad Cloth House — Clean Canonical Sitemap
      Website : https://ahmad-cloths.vercel.app
      Updated : ${TODAY}
      Total Unique Indexable URLs: ${entries.length}
      0 Duplicate URLs · 0 Query Pagination · 0 Thin Doorways
    ════════════════════════════════════════════════════════
  -->
`;

for (const entry of entries) {
  xml += `  <url><loc>${entry.loc}</loc><lastmod>${entry.lastmod}</lastmod><changefreq>${entry.changefreq}</changefreq><priority>${entry.priority}</priority></url>\n`;
}

xml += `</urlset>\n`;

fs.writeFileSync('public/sitemap.xml', xml, 'utf8');
console.log(`Generated public/sitemap.xml with ${entries.length} valid unique URLs (0 duplicates).`);
