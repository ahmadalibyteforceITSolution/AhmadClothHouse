const fs = require('fs')
const path = require('path')
const vm = require('vm')

const BASE_URL = 'https://ahmad-cloths.vercel.app'
const DEFAULT_IMAGE = `${BASE_URL}/og-image.png`
const DIST_DIR = path.resolve('dist')

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function escapeAttr(str) {
  return escapeHtml(str).replace(/\r?\n/g, ' ')
}

function toIsoDate(dateStr) {
  if (!dateStr) return '2026-07-11'
  const str = String(dateStr).trim()
  if (/^\d{4}-\d{2}-\d{2}/.test(str)) return str.slice(0, 10)
  const parsed = new Date(str)
  if (!Number.isNaN(parsed.getTime())) {
    const y = parsed.getFullYear()
    const m = String(parsed.getMonth() + 1).padStart(2, '0')
    const d = String(parsed.getDate()).padStart(2, '0')
    return `${y}-${m}-${d}`
  }
  return '2026-07-11'
}

function truncate(str, max) {
  const clean = String(str || '').replace(/\s+/g, ' ').trim()
  if (clean.length <= max) return clean
  return `${clean.slice(0, max - 3).trim()}...`
}

function loadProducts() {
  const raw = fs.readFileSync(path.resolve('src/constants/winterCatalog.js'), 'utf8')
  const transformed = raw
    .replace(/^\s*import\s+(\w+)\s+from\s+['"][^'"]+['"];?\s*$/gm, `const $1 = '${DEFAULT_IMAGE}';`)
    .replace(/export\s+(const|function)\s+/g, '$1 ')

  const sandbox = {}
  vm.runInNewContext(`${transformed}\n__result = { WINTER_PRODUCTS, BRAND_COUNTS };`, sandbox)
  return sandbox.__result.WINTER_PRODUCTS || []
}

function loadBlogs() {
  const raw = fs.readFileSync(path.resolve('src/data/blogs.js'), 'utf8')
  const transformed = raw
    .replace(/^\s*import\s+(\w+)\s+from\s+['"][^'"]+['"];?\s*$/gm, `const $1 = '${DEFAULT_IMAGE}';`)
    .replace(/export\s+const\s+blogs\s*=/, 'const blogs =')

  const sandbox = {}
  vm.runInNewContext(`${transformed}\n__result = blogs;`, sandbox)
  return sandbox.__result || []
}

function markdownToHtml(md) {
  const lines = String(md || '').split('\n')
  const out = []
  let inList = false
  let listTag = 'ul'

  const closeList = () => {
    if (inList) {
      out.push(`</${listTag}>`)
      inList = false
    }
  }

  const inline = (text) => {
    let s = escapeHtml(text)
    s = s.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
      const safeHref = href.startsWith('/') || href.startsWith('http') ? href : '/'
      return `<a href="${escapeAttr(safeHref)}">${label}</a>`
    })
    return s
  }

  for (const rawLine of lines) {
    const line = rawLine.trim()
    if (!line || line === '---' || line.startsWith('|')) {
      closeList()
      continue
    }
    if (line.startsWith('### ')) {
      closeList()
      out.push(`<h3>${inline(line.slice(4))}</h3>`)
    } else if (line.startsWith('## ') || line.startsWith('# ')) {
      closeList()
      const text = line.startsWith('## ') ? line.slice(3) : line.slice(2)
      out.push(`<h2>${inline(text)}</h2>`)
    } else if (line.startsWith('> ')) {
      closeList()
      out.push(`<blockquote>${inline(line.slice(2))}</blockquote>`)
    } else if (/^[-*]\s+/.test(line)) {
      if (!inList || listTag !== 'ul') {
        closeList()
        inList = true
        listTag = 'ul'
        out.push('<ul>')
      }
      out.push(`<li>${inline(line.replace(/^[-*]\s+/, ''))}</li>`)
    } else if (/^\d+\.\s+/.test(line)) {
      if (!inList || listTag !== 'ol') {
        closeList()
        inList = true
        listTag = 'ol'
        out.push('<ol>')
      }
      out.push(`<li>${inline(line.replace(/^\d+\.\s+/, ''))}</li>`)
    } else {
      closeList()
      out.push(`<p>${inline(line)}</p>`)
    }
  }
  closeList()
  return out.join('\n')
}

function buildNavHtml() {
  return `
<header>
  <nav aria-label="Primary Navigation">
    <a href="/">Ahmad Cloth House Home</a>
    <a href="/shop">All Winter Collection 2026</a>
    <a href="/shop/Saya">Saya Khaddar</a>
    <a href="/shop/Maria.B">Maria.B Winter 2026</a>
    <a href="/shop/Sana%20Safinaz">Sana Safinaz</a>
    <a href="/shop/Khaddar">3 Piece Khaddar</a>
    <a href="/shop/Velvet">Winter Velvet</a>
    <a href="/shop/Sale">Winter Sale</a>
    <a href="/shop/Unstitched">Unstitched Suits</a>
    <a href="/blog">Style Journal</a>
    <a href="/about">About Us</a>
    <a href="/contact">Contact</a>
  </nav>
</header>`
}

function buildFooterHtml() {
  return `
<footer>
  <nav aria-label="Footer Navigation">
    <a href="/">Home</a>
    <a href="/shop">Shop All Winter Suits</a>
    <a href="/shop/Saya">Saya Khaddar Unstitched</a>
    <a href="/shop/Maria.B">Maria.B Winter Collection</a>
    <a href="/shop/Sana%20Safinaz">Sana Safinaz Mahay &amp; Muzlin</a>
    <a href="/shop/Khaddar">Khaddar 3 Piece</a>
    <a href="/shop/Velvet">Winter Velvet Luxury</a>
    <a href="/shop/Sale">Winter Sale</a>
    <a href="/shop/Unstitched">Unstitched Suits Pakistan</a>
    <a href="/blog">Fashion Style Journal</a>
    <a href="/about">About Ahmad Cloth House</a>
    <a href="/contact">Store Locator &amp; Contact</a>
    <a href="/privacy">Privacy Policy</a>
    <a href="/terms">Terms of Service</a>
    <a href="/cookies">Cookie Policy</a>
  </nav>
  <p>Ahmad Cloth House (Ahmad Premium Fabrics), Bagrian Chowk, Near Afzal Electronics, Lahore, Pakistan. WhatsApp &amp; COD Orders: +92 324 4902607.</p>
</footer>`
}

function renderPage(baseTemplate, {
  urlPath,
  title,
  description,
  keywords,
  ogType = 'website',
  ogImage = DEFAULT_IMAGE,
  publishedTime = null,
  modifiedTime = null,
  jsonLd = [],
  bodyHtml = '',
  keepBaseJsonLd = false
}) {
  const normalizedPath = urlPath === '/' ? '/' : urlPath.replace(/\/+$/, '')
  const canonicalUrl = `${BASE_URL}${normalizedPath}`
  const safeTitle = escapeHtml(title)
  const safeDesc = escapeAttr(description)
  const safeKeywords = escapeAttr(keywords || 'Ahmad Cloth House, Winter Collection 2026 Pakistan, Saya Khaddar, Maria.B, Sana Safinaz, unstitched suits')
  const safeImage = escapeAttr(ogImage || DEFAULT_IMAGE)

  let html = baseTemplate

  // Replace <title>
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)

  // Replace primary meta description & keywords
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${safeDesc}" />`
  )
  html = html.replace(
    /<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="keywords" content="${safeKeywords}" />`
  )

  // Replace OG & Twitter tags
  html = html.replace(/<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:type" content="${escapeAttr(ogType)}" />`)
  html = html.replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:title" content="${safeTitle}" />`)
  html = html.replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:description" content="${safeDesc}" />`)
  html = html.replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:url" content="${escapeAttr(canonicalUrl)}" />`)
  html = html.replace(/<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:image" content="${safeImage}" />`)
  html = html.replace(/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:title" content="${safeTitle}" />`)
  html = html.replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:description" content="${safeDesc}" />`)
  html = html.replace(/<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:image" content="${safeImage}" />`)

  // Inject canonical + optional article dates right after robots meta
  let extraHead = `\n    <link rel="canonical" href="${escapeAttr(canonicalUrl)}" />`
  if (publishedTime) {
    extraHead += `\n    <meta property="article:published_time" content="${escapeAttr(publishedTime)}" />`
  }
  if (modifiedTime) {
    extraHead += `\n    <meta property="article:modified_time" content="${escapeAttr(modifiedTime)}" />`
  }
  html = html.replace(
    /(<meta\s+name="robots"\s+content="[^"]*"\s*\/?>)/i,
    `$1${extraHead}`
  )

  // Replace or augment JSON-LD
  const schemaScripts = jsonLd
    .map(obj => `    <script type="application/ld+json">${JSON.stringify(obj)}</script>`)
    .join('\n')

  if (!keepBaseJsonLd) {
    html = html.replace(/\s*<!-- Validated Structured Data \(JSON-LD @graph\) -->\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/i, '')
  }
  if (schemaScripts) {
    html = html.replace('</head>', `${schemaScripts}\n  </head>`)
  }

  // Prevent Flash of Unstyled Prerendered HTML (FOUC) on JS-enabled browsers while preserving full semantic HTML for crawlers
  const foucGuard = `    <script>document.documentElement.classList.add('ach-js');</script>
    <style>
      .ach-js .seo-prerender-shell{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
      .ach-boot-loader{display:none}
      .ach-js .ach-boot-loader{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100vh;background:#fff;gap:14px;font-family:'Montserrat',sans-serif}
      .ach-boot-spinner{width:26px;height:26px;border:2px solid #e8e8e8;border-top-color:#1a1a1a;border-radius:50%;animation:achSpin .7s linear infinite}
      @keyframes achSpin{to{transform:rotate(360deg)}}
    </style>`
  html = html.replace('</head>', `${foucGuard}\n  </head>`)

  // Inject semantic prerendered HTML inside <div id="app">...</div>
  // Vue replaces #app contents smoothly upon client mount.
  const bootLoader = `<div class="ach-boot-loader" aria-hidden="true"><img src="/logo.png" alt="" width="54" height="54" style="object-fit:contain" /><div class="ach-boot-spinner"></div></div>`
  const wrappedBody = `${bootLoader}\n<div class="seo-prerender-shell">\n${buildNavHtml()}\n<main>\n${bodyHtml}\n</main>\n${buildFooterHtml()}\n</div>`
  html = html.replace('<div id="app"></div>', `<div id="app">${wrappedBody}</div>`)

  return html
}

function writeRouteFile(urlPath, html) {
  let targetFile
  if (urlPath === '/') {
    targetFile = path.join(DIST_DIR, 'index.html')
  } else {
    const decoded = decodeURIComponent(urlPath).replace(/^\/+|\/+$/g, '')
    targetFile = path.join(DIST_DIR, `${decoded}.html`)
  }
  fs.mkdirSync(path.dirname(targetFile), { recursive: true })
  fs.writeFileSync(targetFile, html, 'utf8')
}

function run() {
  const baseTemplatePath = path.join(DIST_DIR, 'index.html')
  if (!fs.existsSync(baseTemplatePath)) {
    throw new Error('dist/index.html not found. Run vite build before prerender-seo.cjs.')
  }

  const baseTemplate = fs.readFileSync(baseTemplatePath, 'utf8')
  const products = loadProducts()
  const blogs = loadBlogs()

  let generatedCount = 0

  // 1. Homepage (/)
  const homeBody = `
<h1>Ahmad Cloth House Winter Collection 2026 Unstitched Suits Pakistan</h1>
<p>Shop ${products.length}+ original Winter Collection 2026 unstitched suits in Pakistan from Saya Khaddar, Maria.B M.Prints &amp; Velvet, and Sana Safinaz Mahay &amp; Muzlin with verified PKR prices and nationwide Cash on Delivery from our Lahore showroom at Bagrian Chowk.</p>
<section>
  <h2>Shop By Brand &amp; Winter Fabric</h2>
  <ul>
    <li><a href="/shop/Saya">Saya Khaddar Unstitched Winter 2026 (46 Suits)</a></li>
    <li><a href="/shop/Maria.B">Maria.B M.Prints, Khaddar &amp; Velvet Winter 2026 (39 Suits)</a></li>
    <li><a href="/shop/Sana%20Safinaz">Sana Safinaz Mahay, Muzlin &amp; Velvet Winter 2026 (22 Suits)</a></li>
    <li><a href="/shop/Khaddar">3 Piece Unstitched Khaddar Winter Suits</a></li>
    <li><a href="/shop/Velvet">Luxury Embroidered Winter Velvet Suits</a></li>
    <li><a href="/shop/Sale">Winter Collection 2026 Sale Up to 30% Off</a></li>
    <li><a href="/shop/Unstitched">All Unstitched Winter Suits Pakistan</a></li>
  </ul>
</section>
<section>
  <h2>Featured Winter 2026 Unstitched Suits</h2>
  <ul>
    ${products.slice(0, 24).map(p => `<li><a href="/product/${escapeAttr(p.id)}">${escapeHtml(p.brand)} ${escapeHtml(p.title)} (${escapeHtml(p.sku)}), PKR ${Number(p.price).toLocaleString('en-PK')}</a></li>`).join('\n    ')}
  </ul>
  <p><a href="/shop">Browse all ${products.length} original Winter Collection 2026 suits</a></p>
</section>
<section>
  <h2>Pakistani Fashion &amp; Fabric Style Journal</h2>
  <ul>
    ${blogs.slice(0, 18).map(b => `<li><a href="/blog/${escapeAttr(b.slug)}">${escapeHtml(b.title)}</a></li>`).join('\n    ')}
  </ul>
  <p><a href="/blog">Read all ${blogs.length} fashion &amp; fabric guides</a></p>
</section>`

  writeRouteFile('/', renderPage(baseTemplate, {
    urlPath: '/',
    title: 'Ahmad Cloth House, Winter Collection 2026 Suits Pakistan',
    description: 'Shop 107+ original Winter Collection 2026 unstitched suits in Pakistan, featuring Saya Khaddar, Maria.B & Sana Safinaz with verified PKR prices & nationwide COD.',
    ogImage: products[0]?.image || DEFAULT_IMAGE,
    bodyHtml: homeBody,
    keepBaseJsonLd: true
  }))
  generatedCount++

  // 2. Shop Catalog Page (/shop)
  const shopBody = `
<h1>Shop Winter Collection 2026 Unstitched Suits Pakistan</h1>
<p>Browse all ${products.length} original Winter Collection 2026 unstitched suits at Ahmad Cloth House including Saya Khaddar, Maria.B M.Prints, Twill Linen &amp; Velvet, and Sana Safinaz Mahay &amp; Muzlin with verified PKR retail pricing and fast Cash on Delivery across Pakistan.</p>
<ul>
  ${products.map(p => `<li><a href="/product/${escapeAttr(p.id)}">${escapeHtml(p.brand)} ${escapeHtml(p.title)} (${escapeHtml(p.sku)}), ${escapeHtml(p.fabric)}, PKR ${Number(p.price).toLocaleString('en-PK')}</a></li>`).join('\n  ')}
</ul>`

  writeRouteFile('/shop', renderPage(baseTemplate, {
    urlPath: '/shop',
    title: 'Shop Winter Suits 2026: Saya, Maria.B & Sana Safinaz',
    description: 'Browse 107+ authentic Pakistani winter unstitched suits from Saya Khaddar, Maria.B Twill Linen & Velvet, and Sana Safinaz Mahay & Muzlin with nationwide COD.',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Shop Winter Suits 2026, Ahmad Cloth House',
        url: `${BASE_URL}/shop`
      },
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Winter Collection 2026 Unstitched Suits',
        numberOfItems: products.length,
        itemListElement: products.slice(0, 50).map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: `${p.brand} ${p.title} (${p.sku})`,
          url: `${BASE_URL}/product/${p.id}`
        }))
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Shop', item: `${BASE_URL}/shop` }
        ]
      }
    ],
    bodyHtml: shopBody
  }))
  generatedCount++

  // 3. Shop Category Pages (/shop/:category)
  const categories = [
    {
      path: '/shop/Saya',
      name: 'Saya',
      title: 'Saya Khaddar Unstitched Winter 2026, Ahmad Cloth House',
      description: 'Shop 46 authentic Saya Khaddar 2P & 3P unstitched winter suits in Pakistan (PKR 1,799 to 3,499) with verified brand prices & nationwide COD.',
      filter: p => p.brand === 'Saya'
    },
    {
      path: '/shop/Maria.B',
      name: 'Maria.B',
      title: 'Maria.B Winter Collection 2026, Twill Linen & Velvet',
      description: 'Explore 39 original Maria.B Winter 2026 unstitched suits, featuring M.Prints embroidered twill linen, khaddar & velvet luxury with nationwide COD.',
      filter: p => p.brand === 'Maria.B'
    },
    {
      path: '/shop/Sana%20Safinaz',
      name: 'Sana Safinaz',
      title: 'Sana Safinaz Winter 2026, Mahay & Muzlin Unstitched',
      description: 'Buy 22 original Sana Safinaz Winter 2026 Mahay printed linen & Muzlin embroidered shawl suits with transparent PKR pricing & fast COD.',
      filter: p => p.brand === 'Sana Safinaz'
    },
    {
      path: '/shop/Khaddar',
      name: 'Khaddar',
      title: '3 Piece Khaddar Winter Suits 2026 Pakistan, PKR 1,799+',
      description: 'Shop original 2P & 3P unstitched khaddar winter suits by Saya & Maria.B with real brand photos, verified PKR prices & nationwide COD.',
      filter: p => p.fabric.toLowerCase().includes('khaddar')
    },
    {
      path: '/shop/Velvet',
      name: 'Velvet',
      title: 'Winter Velvet Unstitched Suits 2026, Maria.B & Sana Safinaz',
      description: 'Discover luxury embroidered Pakistani winter velvet unstitched suits by Maria.B & Sana Safinaz for winter weddings & formals with COD.',
      filter: p => p.fabric.toLowerCase().includes('velvet')
    },
    {
      path: '/shop/Sale',
      name: 'Sale',
      title: 'Winter Collection 2026 Sale Up to 30% Off, Ahmad Cloth House',
      description: 'Save up to 30% on original Saya Khaddar, Maria.B & Sana Safinaz Winter 2026 unstitched suits with transparent compare-at PKR pricing & COD.',
      filter: p => p.originalPrice > p.price
    },
    {
      path: '/shop/Unstitched',
      name: 'Unstitched',
      title: 'Unstitched Winter Suits 2026 Pakistan, 107+ Original Designs',
      description: 'Browse 107+ original 2-piece & 3-piece unstitched winter suits in khaddar, twill linen, muzlin & velvet with nationwide Cash on Delivery.',
      filter: () => true
    }
  ]

  for (const cat of categories) {
    const matched = products.filter(cat.filter)
    const catBody = `
<h1>${escapeHtml(cat.title)}</h1>
<p>${escapeHtml(cat.description)} Showing ${matched.length} original unstitched winter suits from Ahmad Cloth House Lahore.</p>
<ul>
  ${matched.map(p => `<li><a href="/product/${escapeAttr(p.id)}">${escapeHtml(p.brand)} ${escapeHtml(p.title)} (${escapeHtml(p.sku)}), PKR ${Number(p.price).toLocaleString('en-PK')}</a></li>`).join('\n  ')}
</ul>`

    writeRouteFile(cat.path, renderPage(baseTemplate, {
      urlPath: cat.path,
      title: cat.title,
      description: cat.description,
      ogImage: matched[0]?.image || DEFAULT_IMAGE,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: cat.title,
          description: cat.description,
          url: `${BASE_URL}${cat.path}`
        },
        {
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: `${cat.name} Winter Collection 2026 Suits`,
          numberOfItems: matched.length,
          itemListElement: matched.slice(0, 50).map((p, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: `${p.brand} ${p.title} (${p.sku})`,
            url: `${BASE_URL}/product/${p.id}`
          }))
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Shop', item: `${BASE_URL}/shop` },
            { '@type': 'ListItem', position: 3, name: cat.name, item: `${BASE_URL}${cat.path}` }
          ]
        }
      ],
      bodyHtml: catBody
    }))
    generatedCount++
  }

  // 4. All Product Detail Pages (/product/:id)
  for (let i = 0; i < products.length; i++) {
    const p = products[i]
    const urlPath = `/product/${p.id}`
    const fullUrl = `${BASE_URL}${urlPath}`
    const pageTitle = truncate(`${p.brand} ${p.sku} ${p.fabric} Suit, Ahmad Cloth House`, 64)
    const pageDesc = truncate(
      `Buy original ${p.brand} ${p.title} (${p.sku}) in ${p.fabric} for PKR ${Number(p.price).toLocaleString('en-PK')} at Ahmad Cloth House. Verified Winter 2026 unstitched suit with nationwide COD.`,
      158
    )
    const related = products.filter(x => x.id !== p.id && x.brand === p.brand).slice(0, 6)
    const brandPath = `/shop/${encodeURIComponent(p.brand)}`

    const prodBody = `
<nav aria-label="Breadcrumb">
  <a href="/">Home</a> / <a href="/shop">Shop</a> / <a href="${brandPath}">${escapeHtml(p.brand)}</a> / <span>${escapeHtml(p.sku)}</span>
</nav>
<article>
  <h1>${escapeHtml(p.brand)} ${escapeHtml(p.title)} (${escapeHtml(p.sku)})</h1>
  <img src="${escapeAttr(p.image || DEFAULT_IMAGE)}" alt="${escapeAttr(`${p.brand} ${p.title} ${p.sku}`)}" />
  <p><strong>Brand:</strong> ${escapeHtml(p.brand)} &middot; <strong>Collection:</strong> ${escapeHtml(p.collection)} &middot; <strong>Fabric:</strong> ${escapeHtml(p.fabric)} &middot; <strong>Type:</strong> ${escapeHtml(p.pieces)}</p>
  <p><strong>Price:</strong> PKR ${Number(p.price).toLocaleString('en-PK')}${p.originalPrice > p.price ? ` (Original Price: PKR ${Number(p.originalPrice).toLocaleString('en-PK')}, ${p.discountPct}% OFF)` : ''}</p>
  <p>${escapeHtml(p.description)}</p>
  <h2>Product Highlights &amp; Delivery</h2>
  <ul>
    ${(p.details || []).map(d => `<li>${escapeHtml(d)}</li>`).join('\n    ')}
  </ul>
  <h2>Fabric Care Instructions</h2>
  <p>Pre-soak unstitched fabric in cool water before tailoring, dry in shade, and press on medium heat. Dry clean recommended for embroidered velvet and silk pieces.</p>
</article>
<section>
  <h2>More ${escapeHtml(p.brand)} Winter 2026 Suits</h2>
  <ul>
    ${related.map(r => `<li><a href="/product/${escapeAttr(r.id)}">${escapeHtml(r.brand)} ${escapeHtml(r.title)} (${escapeHtml(r.sku)}), PKR ${Number(r.price).toLocaleString('en-PK')}</a></li>`).join('\n    ')}
  </ul>
</section>`

    writeRouteFile(urlPath, renderPage(baseTemplate, {
      urlPath,
      title: pageTitle,
      description: pageDesc,
      keywords: `${p.brand}, ${p.sku}, ${p.fabric}, ${p.collection}, unstitched winter suit Pakistan, Ahmad Cloth House`,
      ogType: 'product',
      ogImage: p.image || DEFAULT_IMAGE,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Product',
          '@id': `${fullUrl}#product`,
          name: `${p.brand} ${p.title} (${p.sku})`,
          sku: p.sku,
          brand: { '@type': 'Brand', name: p.brand },
          category: p.collection,
          material: p.fabric,
          description: p.description,
          image: p.images && p.images.length ? p.images : [p.image || DEFAULT_IMAGE],
          offers: {
            '@type': 'Offer',
            url: fullUrl,
            priceCurrency: 'PKR',
            price: String(p.price),
            availability: 'https://schema.org/InStock',
            itemCondition: 'https://schema.org/NewCondition',
            seller: { '@type': 'Organization', name: 'Ahmad Cloth House' }
          }
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Shop', item: `${BASE_URL}/shop` },
            { '@type': 'ListItem', position: 3, name: p.brand, item: `${BASE_URL}${brandPath}` },
            { '@type': 'ListItem', position: 4, name: `${p.brand} ${p.sku}`, item: fullUrl }
          ]
        }
      ],
      bodyHtml: prodBody
    }))
    generatedCount++
  }

  // 5. Blog List Page (/blog)
  const blogListBody = `
<h1>Pakistani Fashion Journal 2026: Style &amp; Fabric Guides</h1>
<p>Explore ${blogs.length} in-depth guides from Ahmad Cloth House covering Pakistani winter khaddar, velvet, twill linen, Saya, Maria.B, Sana Safinaz collections, custom tailoring tips, and seasonal care instructions.</p>
<ul>
  ${blogs.map(b => `<li><a href="/blog/${escapeAttr(b.slug)}">${escapeHtml(b.title)}</a>, <time datetime="${toIsoDate(b.date)}">${escapeHtml(b.date)}</time> (${escapeHtml(b.category)})</li>`).join('\n  ')}
</ul>`

  writeRouteFile('/blog', renderPage(baseTemplate, {
    urlPath: '/blog',
    title: 'Pakistani Fashion Journal 2026, Style & Fabric Guides',
    description: 'Read 2026 Pakistani fashion guides, khaddar & velvet care tips, Saya, Maria.B & Sana Safinaz pricing breakdowns, and seasonal styling advice.',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: 'Ahmad Cloth House Style Journal',
        url: `${BASE_URL}/blog`
      },
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Ahmad Cloth House Style Journal Articles',
        numberOfItems: blogs.length,
        itemListElement: blogs.slice(0, 50).map((b, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: b.title,
          url: `${BASE_URL}/blog/${b.slug}`
        }))
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Style Journal', item: `${BASE_URL}/blog` }
        ]
      }
    ],
    bodyHtml: blogListBody
  }))
  generatedCount++

  // 6. All Blog Article Pages (/blog/:slug)
  const seenBlogTitles = new Set()
  const seenBlogDescs = new Set()

  for (let i = 0; i < blogs.length; i++) {
    const b = blogs[i]
    const urlPath = `/blog/${b.slug}`
    const fullUrl = `${BASE_URL}${urlPath}`
    const isoDate = toIsoDate(b.date)

    let pageTitle = truncate(`${b.title}, Ahmad Cloth House`, 64)
    if (seenBlogTitles.has(pageTitle)) {
      pageTitle = truncate(`${b.title} (${b.id || i + 1}), Ahmad Cloth House`, 64)
    }
    seenBlogTitles.add(pageTitle)

    const baseSummary = (b.summary || '').trim()
    const catLabel = (b.category || 'Pakistani fashion').trim()
    const descSuffix = `Explore this ${/guide$/i.test(catLabel) ? catLabel : `${catLabel} guide`} on Ahmad Cloth House with 2026 unstitched fabric tips and verified PKR prices.`
    const expandedSummary = baseSummary.length >= 120
      ? baseSummary
      : (baseSummary
          ? `${baseSummary.replace(/[.!?]+$/, '')}. ${descSuffix}`
          : `Read ${b.title} on the Ahmad Cloth House Journal. ${descSuffix}`)
    let pageDesc = truncate(expandedSummary, 155)
    if (seenBlogDescs.has(pageDesc)) {
      pageDesc = truncate(`${b.title}: ${pageDesc}`, 155)
    }
    seenBlogDescs.add(pageDesc)

    const pageImage = typeof b.image === 'string' && b.image.startsWith('http') ? b.image : DEFAULT_IMAGE
    const relatedBlogs = [
      blogs[(i + 1) % blogs.length],
      blogs[(i + 2) % blogs.length],
      blogs[(i + 3) % blogs.length]
    ].filter(x => x && x.slug !== b.slug)
    const featuredProds = products.slice((i * 3) % Math.max(1, products.length - 4), ((i * 3) % Math.max(1, products.length - 4)) + 4)

    const normalizedContentHtml = markdownToHtml(b.content)
      .replace(/href="\/shop\/Lawn"/gi, 'href="/shop/Unstitched"')
      .replace(/href="\/shop\/Bridal"/gi, 'href="/shop/Velvet"')
      .replace(/href="\/shop\/Pret"/gi, 'href="/shop"')
      .replace(/href="\/shop\/Dhanak"/gi, 'href="/shop/Khaddar"')

    const articleBody = `
<nav aria-label="Breadcrumb">
  <a href="/">Home</a> / <a href="/blog">Style Journal</a> / <span>${escapeHtml(b.category)}</span>
</nav>
<article>
  <header>
    <p>${escapeHtml(b.category)} · <time datetime="${isoDate}">${escapeHtml(b.date)}</time> · By ${escapeHtml(b.author || 'Ahmad Cloth House Editorial')}</p>
    <h1>${escapeHtml(b.title)}</h1>
    ${b.summary ? `<p>${escapeHtml(b.summary)}</p>` : ''}
  </header>
  ${normalizedContentHtml}
</article>
<section>
  <h2>Shop Featured Winter 2026 Suits</h2>
  <ul>
    ${featuredProds.map(p => `<li><a href="/product/${escapeAttr(p.id)}">${escapeHtml(p.brand)} ${escapeHtml(p.title)} (${escapeHtml(p.sku)}), PKR ${Number(p.price).toLocaleString('en-PK')}</a></li>`).join('\n    ')}
  </ul>
</section>
<section>
  <h2>Related Articles</h2>
  <ul>
    ${relatedBlogs.map(r => `<li><a href="/blog/${escapeAttr(r.slug)}">${escapeHtml(r.title)}</a></li>`).join('\n    ')}
  </ul>
</section>`

    writeRouteFile(urlPath, renderPage(baseTemplate, {
      urlPath,
      title: pageTitle,
      description: pageDesc,
      keywords: `${b.category}, ${b.title}, Pakistani fashion 2026, Ahmad Cloth House`,
      ogType: 'article',
      ogImage: pageImage,
      publishedTime: isoDate,
      modifiedTime: isoDate,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: b.title,
          description: pageDesc,
          image: pageImage,
          url: fullUrl,
          datePublished: isoDate,
          dateModified: isoDate,
          author: {
            '@type': 'Person',
            name: b.author || 'Ahmad Cloth House Editorial'
          },
          publisher: {
            '@type': 'Organization',
            name: 'Ahmad Cloth House',
            logo: { '@type': 'ImageObject', url: `${BASE_URL}/logo.png` }
          },
          mainEntityOfPage: { '@type': 'WebPage', '@id': fullUrl },
          articleSection: b.category
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Style Journal', item: `${BASE_URL}/blog` },
            { '@type': 'ListItem', position: 3, name: b.title, item: fullUrl }
          ]
        }
      ],
      bodyHtml: articleBody
    }))
    generatedCount++
  }

  // 7. Core Static Pages (/about, /contact, /privacy, /terms, /cookies)
  const staticPages = [
    {
      path: '/about',
      name: 'About Us',
      schemaType: 'AboutPage',
      title: 'About Ahmad Cloth House, Lahore Unstitched Fabrics Boutique',
      description: 'Learn about Ahmad Cloth House at Bagrian Chowk, Lahore for 100% authentic Saya Khaddar, Maria.B & Sana Safinaz Winter 2026 unstitched suits with COD.',
      body: `
<h1>About Ahmad Cloth House, Lahore Unstitched Fabrics Boutique</h1>
<p>Ahmad Cloth House (Ahmad Premium Fabrics), located at Bagrian Chowk near Afzal Electronics in Lahore, Pakistan, is a dedicated stockist of 100% original Pakistani winter unstitched fabrics.</p>
<p>Our Winter Collection 2026 features 107 verified suits across three leading Pakistani fashion houses: 46 Saya Khaddar 2-piece and 3-piece suits, 39 Maria.B M.Prints, Khaddar and Luxury Velvet suits, and 22 Sana Safinaz Mahay, Muzlin and Velvet winter ensembles.</p>
<p>Every order ships nationwide across Pakistan via Cash on Delivery within 2 to 4 working days, backed by direct WhatsApp concierge support on +92 324 4902607.</p>
<p><a href="/shop">Explore our Winter Collection 2026</a> or <a href="/contact">visit our Lahore showroom</a>.</p>`
    },
    {
      path: '/contact',
      name: 'Contact Us',
      schemaType: 'ContactPage',
      title: 'Contact Ahmad Cloth House Lahore, WhatsApp & COD Orders',
      description: 'Contact Ahmad Cloth House at Bagrian Chowk, Lahore or WhatsApp +92 324 4902607 for Cash on Delivery orders, fabric videos, and wholesale inquiries.',
      body: `
<h1>Contact Ahmad Cloth House Lahore</h1>
<p>Reach Ahmad Cloth House directly for Cash on Delivery orders, daylight fabric videos, exchange assistance, or wholesale unstitched suit inquiries.</p>
<ul>
  <li><strong>Showroom Address:</strong> Bagrian Chowk, Near Afzal Electronics (Front), Lahore, Punjab 54000, Pakistan</li>
  <li><strong>Phone &amp; WhatsApp:</strong> +92 324 4902607 (0324-4902607)</li>
  <li><strong>Email:</strong> ahmadalihafeez26@gmail.com</li>
  <li><strong>Delivery Coverage:</strong> Nationwide Cash on Delivery across Pakistan (2-4 working days)</li>
</ul>
<p><a href="/shop">Browse Winter Collection 2026</a> · <a href="/about">Learn more about our boutique</a></p>`
    },
    {
      path: '/privacy',
      name: 'Privacy Policy',
      schemaType: 'WebPage',
      title: 'Privacy Policy, Ahmad Cloth House Data Protection',
      description: 'Learn how Ahmad Cloth House protects your personal information, Cash on Delivery order details, and online shopping privacy in Pakistan.',
      body: `
<h1>Privacy Policy, Ahmad Cloth House</h1>
<p>Ahmad Cloth House respects your privacy and collects only the information necessary to process and deliver your unstitched clothing orders, including your name, delivery address, phone number, and order preferences.</p>
<p>We never sell or rent customer contact data to third parties. Information shared over WhatsApp (+92 324 4902607) or checkout forms is used strictly for order confirmation, courier dispatch, and customer support.</p>
<p>For privacy inquiries or data removal requests, email ahmadalihafeez26@gmail.com or visit our <a href="/contact">Contact page</a>.</p>`
    },
    {
      path: '/terms',
      name: 'Terms of Service',
      schemaType: 'WebPage',
      title: 'Terms of Service, Ahmad Cloth House Client Agreement',
      description: 'Read the terms, Cash on Delivery shipping timelines, and exchange policy for shopping original winter unstitched suits at Ahmad Cloth House.',
      body: `
<h1>Terms of Service &amp; Exchange Policy, Ahmad Cloth House</h1>
<p>All unstitched suits listed at Ahmad Cloth House are 100% original brand articles priced transparently in Pakistani Rupees (PKR). Standard Cash on Delivery dispatch takes 2 to 4 working days across Pakistan.</p>
<p>Unopened, unstitched suits in original packaging with intact brand tags may be exchanged within 7 days of delivery by contacting +92 324 4902607.</p>
<p>Review our <a href="/privacy">Privacy Policy</a> and <a href="/cookies">Cookie Policy</a>, or <a href="/shop">continue shopping</a>.</p>`
    },
    {
      path: '/cookies',
      name: 'Cookie Policy',
      schemaType: 'WebPage',
      title: 'Cookie Policy, Ahmad Cloth House Digital Experience',
      description: 'Information about how Ahmad Cloth House uses cookies and local storage to preserve your shopping bag, preferences, and site performance.',
      body: `
<h1>Cookie Policy, Ahmad Cloth House</h1>
<p>Ahmad Cloth House uses essential browser storage and analytics cookies to remember your shopping bag items, maintain fast page navigation, and understand which Winter Collection 2026 fabrics and guides are most helpful to visitors.</p>
<p>You can manage or clear cookies anytime in your browser settings. See our <a href="/privacy">Privacy Policy</a> and <a href="/terms">Terms of Service</a> for more details.</p>`
    }
  ]

  for (const page of staticPages) {
    writeRouteFile(page.path, renderPage(baseTemplate, {
      urlPath: page.path,
      title: page.title,
      description: page.description,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': page.schemaType,
          name: page.title,
          description: page.description,
          url: `${BASE_URL}${page.path}`
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: page.name, item: `${BASE_URL}${page.path}` }
          ]
        }
      ],
      bodyHtml: page.body
    }))
    generatedCount++
  }

  console.log(`Prerendered ${generatedCount} static SEO HTML pages into dist/ (${products.length} products, ${blogs.length} blogs, ${categories.length} shop categories, 7 core pages).`)
}

run()
