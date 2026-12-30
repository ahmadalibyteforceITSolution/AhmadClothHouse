import { createRouter, createWebHistory } from 'vue-router'
import { useLoadingStore } from '../stores/loading'
import { useCartStore } from '../stores/cart'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('../views/Home.vue'),
    meta: {
      title: 'Ahmad Cloth House | Winter Collection 2026 Suits Pakistan',
      description: 'Shop 107+ original Winter Collection 2026 unstitched suits in Pakistan — Saya Khaddar, Maria.B & Sana Safinaz with verified PKR prices & nationwide COD.',
      keywords: 'Ahmad Cloth House, winter collection 2026 Pakistan, Saya khaddar unstitched 3 piece, Maria B winter collection 2026, Sana Safinaz Mahay Muzlin 2026, unstitched winter suits PKR, cash on delivery Pakistan',
      robots: 'index, follow'
    }
  },
  {
    path: '/product/:id',
    name: 'product-detail',
    component: () => import('../views/ProductDetail.vue'),
    props: true,
    meta: {
      title: 'Original Winter Unstitched Suit | Ahmad Premium Fabrics Pakistan',
      description: 'View fabric details, original PKR pricing, and real product photos at Ahmad Premium Fabrics (Ahmad Cloth House). Order via Cash on Delivery or WhatsApp +92 324 4902607.',
      robots: 'index, follow'
    }
  },
  {
    path: '/shop/:category?',
    name: 'shop',
    component: () => import('../views/Shop.vue'),
    props: true,
    meta: {
      title: 'Shop Winter Suits 2026 | Saya, Maria.B & Sana Safinaz',
      description: 'Browse 107+ authentic Pakistani winter unstitched suits — Saya Khaddar, Maria.B Twill Linen & Velvet, and Sana Safinaz Mahay & Muzlin with nationwide COD.',
      keywords: 'shop winter suits Pakistan 2026, Saya khaddar online, Maria B unstitched winter, Sana Safinaz winter 2026, khaddar 3 piece suits PKR, velvet unstitched suits Pakistan',
      robots: 'index, follow'
    }
  },
  {
    path: '/cart',
    name: 'cart',
    component: () => import('../views/Cart.vue'),
    meta: {
      title: 'My Bag | AhmadClothesHouse | Secure Global Checkout',
      description: 'Review your selected fashion pieces at Ahmad Clothes House. We offer secure payments and worldwide shipping for all Pakistani luxury couture.',
      robots: 'noindex, nofollow'
    }
  },
  {
    path: '/favorites',
    name: 'favorites',
    component: () => import('../views/Favorites.vue'),
    meta: {
      title: 'My Saved Couture | AhmadClothesHouse Favorites',
      description: 'Your curated selection of favorite unstitched suites and luxury fashion pieces from Ahmad Clothes House.',
      robots: 'noindex, nofollow'
    }
  },
  {
    path: '/checkout',
    name: 'checkout',
    component: () => import('../views/Checkout.vue'),
    meta: {
      title: 'Secure Global Checkout | AhmadClothesHouse Premium Fashion',
      description: 'Complete your purchase securely at Ahmad Clothes House. We ship our handcrafted Pakistani suits and bridal wear to USA, UK, Canada, UAE and more.',
      robots: 'noindex, nofollow'
    }
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('../views/About.vue'),
    meta: {
      title: 'About Ahmad Cloth House | Lahore Unstitched Fabrics Boutique',
      description: 'Learn about Ahmad Cloth House at Bagrian Chowk, Lahore — 100% authentic Saya Khaddar, Maria.B & Sana Safinaz Winter 2026 unstitched suits with COD.',
      keywords: 'About Ahmad Cloth House, Lahore cloth house Bagrian Chowk, authentic Pakistani unstitched suits, Saya Maria B Sana Safinaz stockist Lahore',
      robots: 'index, follow',
      schema: {
        "@context": "https://schema.org",
        "@type": "AboutPage",
        "name": "Our Story - Ahmad Clothes House",
        "description": "Learn about Ahmad Clothes House mission to bridge artisanal craftsmanship and luxury fashion globally.",
        "url": "https://ahmad-cloths.vercel.app/about"
      }
    }
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('../views/Contact.vue'),
    meta: {
      title: 'Contact Ahmad Cloth House Lahore | WhatsApp & COD Orders',
      description: 'Contact Ahmad Cloth House at Bagrian Chowk, Lahore or WhatsApp +92 324 4902607 for Cash on Delivery orders, fabric videos, and wholesale inquiries.',
      keywords: 'Contact Ahmad Cloth House, Ahmad Cloth House WhatsApp 0324 4902607, Bagrian Chowk Lahore cloth shop, wholesale winter khaddar Pakistan',
      robots: 'index, follow'
    }
  },
  {
    path: '/privacy',
    name: 'privacy',
    component: () => import('../views/Privacy.vue'),
    meta: {
      title: 'Privacy Policy | AhmadClothesHouse Data Protection',
      description: 'Learn how Ahmad Clothes House protects your personal information and ensures a secure luxury shopping experience.',
      robots: 'index, follow'
    }
  },
  {
    path: '/terms',
    name: 'terms',
    component: () => import('../views/Terms.vue'),
    meta: {
      title: 'Terms of Service | AhmadClothesHouse Client Agreement',
      description: 'Read the terms and conditions for shopping at Ahmad Clothes House, Pakistans leading luxury fashion boutique.',
      robots: 'index, follow'
    }
  },
  {
    path: '/cookies',
    name: 'cookies',
    component: () => import('../views/Cookies.vue'),
    meta: {
      title: 'Cookie Policy | AhmadClothesHouse Digital Experience',
      description: 'Information about how Ahmad Clothes House uses cookies to enhance your luxury online shopping experience.',
      robots: 'index, follow'
    }
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('../views/Login.vue'),
    meta: {
      title: 'Enter the House | AhmadClothesHouse Login',
      description: 'Access your Ahmad Clothes House member account to view orders and saved couture.',
      robots: 'noindex, nofollow'
    }
  },
  {
    path: '/signup',
    name: 'signup',
    component: () => import('../views/Signup.vue'),
    meta: {
      title: 'Join the Inner Circle | AhmadClothesHouse Signup',
      description: 'Create your Ahmad Clothes House account for early access to lawn launches and exclusive bridal previews.',
      robots: 'noindex, nofollow'
    }
  },
  {
    path: '/forgot-password',
    name: 'forgot-password',
    component: () => import('../views/ForgotPassword.vue'),
    meta: {
      title: 'Reset Access | AhmadClothesHouse',
      description: 'Recover your Ahmad Clothes House account access safely.',
      robots: 'noindex, nofollow'
    }
  },
  {
    path: '/reset-password/:token',
    name: 'reset-password',
    component: () => import('../views/ResetPassword.vue'),
    meta: {
      title: 'Update Password | AhmadClothesHouse',
      description: 'Set a new secure password for your Ahmad Clothes House boutique account.',
      robots: 'noindex, nofollow'
    }
  },
  {
    path: '/admin/dashboard',
    name: 'admin-dashboard',
    component: () => import('../components/Admin/AdminDashboard.vue'),
    meta: { 
      requiresAdmin: true,
      title: 'Couture Management | AhmadClothesHouse Admin',
      description: 'Ahmad Clothes House administrative portal for collection management.',
      robots: 'noindex, nofollow'
    }
  },
  {
    path: '/invoice/:id?',
    name: 'invoice',
    component: () => import('../views/Invoice.vue'),
    meta: {
      title: 'Order Invoice - Ahmad Clothes House',
      description: 'Official Tax Invoice and Order Receipt from Ahmad Clothes House Atelier.',
      robots: 'noindex, nofollow',
      requiresAdmin: true
    }
  },
  {
    path: '/track-order',
    name: 'track-order',
    component: () => import('../views/TrackOrder.vue'),
    meta: {
      title: 'Track Your Couture | AhmadClothesHouse Real-time Tracking',
      description: 'Track the delivery status of your luxury apparel from Ahmad Clothes House in real-time.',
      robots: 'noindex, nofollow'
    }
  },
  {
    path: '/dashboard',
    name: 'dashboard',
    component: () => import('../views/UserDashboard.vue'),
    meta: {
      title: 'Client Dashboard - AhmadClothesHouse',
      description: 'Manage your luxury orders and preferences at Ahmad Clothes House.',
      robots: 'noindex, nofollow',
      requiresAuth: true
    }
  },
  {
    path: '/blog',
    name: 'blog-list',
    component: () => import('../views/BlogList.vue'),
    meta: {
      title: 'Pakistani Fashion Journal 2026 | Style & Fabric Guides',
      description: 'Read 2026 Pakistani fashion guides, khaddar & velvet care tips, Saya, Maria.B & Sana Safinaz pricing breakdowns, and seasonal styling advice.',
      keywords: 'Pakistani fashion blog 2026, winter khaddar styling guide, Maria B winter guide, Sana Safinaz fabric guide, Pakistani unstitched suits blog',
      robots: 'index, follow'
    }
  },
  {
    path: '/blog/:slug',
    name: 'blog-detail',
    component: () => import('../views/BlogDetail.vue'),
    props: true,
    meta: {
      title: 'Luxury Fashion Insights | AhmadClothesHouse Blog',
      description: 'Deep dive into the world of Pakistani craftsmanship, high-end design, and luxury fashion storytelling at Ahmad Clothes House.',
      robots: 'index, follow'
    }
  },
  // ══════════════════════════════════════════════
  // SEO LANDING PAGES — Collection, Fabric, Occasion, Lookbook, etc.
  // ══════════════════════════════════════════════
  {
    path: '/collection/:slug',
    name: 'collection',
    component: () => import('../views/SEOLandingPage.vue'),
    props: true,
    meta: {
      title: 'Luxury Collection | Ahmad Clothes House — Pakistani Couture',
      description: 'Explore our exclusive curated collections featuring artisanal Pakistani fashion, luxury fabrics, and bespoke couture at Ahmad Clothes House. Available with worldwide shipping.',
      robots: 'index, follow'
    }
  },
  {
    path: '/fabric/:slug',
    name: 'fabric',
    component: () => import('../views/SEOLandingPage.vue'),
    props: true,
    meta: {
      title: 'Premium Fabric Guide | Ahmad Clothes House — Pakistani Textiles',
      description: 'Discover the finest Pakistani fabrics — lawn, silk, chiffon, khaddar and more. Expert styling and buying guides at Ahmad Clothes House.',
      robots: 'index, follow'
    }
  },
  {
    path: '/occasion/:slug',
    name: 'occasion',
    component: () => import('../views/SEOLandingPage.vue'),
    props: true,
    meta: {
      title: 'Occasion Wear | Ahmad Clothes House — Bridal, Formal & Party',
      description: 'Find the perfect outfit for every occasion — bridal, mehndi, barat, walima, eid, party and formal events at Ahmad Clothes House. Pakistani luxury fashion at its finest.',
      robots: 'index, follow'
    }
  },
  {
    path: '/lookbook/:slug',
    name: 'lookbook',
    component: () => import('../views/SEOLandingPage.vue'),
    props: true,
    meta: {
      title: 'Style Lookbook | Ahmad Clothes House — Fashion Inspiration',
      description: 'Explore curated style lookbooks for every season, occasion and colour palette. Pakistani luxury fashion inspiration at Ahmad Clothes House.',
      robots: 'index, follow'
    }
  },
  {
    path: '/size-guide/:slug?',
    name: 'size-guide',
    component: () => import('../views/SEOLandingPage.vue'),
    props: true,
    meta: {
      title: 'Size Guide & Measurement Chart | Ahmad Clothes House',
      description: 'Complete size guide for Pakistani suits, kurtas, shalwar kameez, bridal wear and more at Ahmad Clothes House. Find your perfect fit with our detailed measurement charts.',
      robots: 'index, follow'
    }
  },
  {
    path: '/care/:slug',
    name: 'care-guide',
    component: () => import('../views/SEOLandingPage.vue'),
    props: true,
    meta: {
      title: 'Fabric Care Guide | Ahmad Clothes House — Clothing Care Tips',
      description: 'Expert fabric care instructions for Pakistani suits, embroidered clothes, silk, lawn and more. Keep your luxury garments looking perfect with Ahmad Clothes House.',
      robots: 'index, follow'
    }
  },
  {
    path: '/shop-in/:city',
    name: 'shop-in-city',
    component: () => import('../views/SEOLandingPage.vue'),
    props: true,
    meta: {
      title: 'Shop Pakistani Fashion Online | Ahmad Clothes House — Worldwide Delivery',
      description: 'Order authentic Pakistani luxury suits, bridal wear and couture with fast delivery worldwide. Ahmad Clothes House ships globally.',
      robots: 'index, follow'
    }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'notfound',
    component: () => import('../views/NotFound.vue'),
    meta: {
      title: 'Undiscovered Design | AhmadClothesHouse',
      description: 'The requested fashion page could not be located at Ahmad Clothes House.',
      robots: 'noindex, nofollow'
    }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

// Navigation Guard
router.beforeEach((to, from, next) => {
  const loading = useLoadingStore()
  loading.setLoading(true)
  
  const token = localStorage.getItem('token')
  const storedUser = localStorage.getItem('user')
  let user = null
  
  if (storedUser && storedUser !== 'undefined') {
    try {
      user = JSON.parse(storedUser)
    } catch (e) {
      console.error('Failed to parse user session', e)
    }
  }


  if (to.meta.requiresAdmin) {
    if (!token || user?.role !== 'admin') {
      return next({ name: 'login', query: { redirect: to.fullPath } })
    }
  }

  if (to.meta.requiresAuth) {
    if (!token) {
      return next({ name: 'login', query: { redirect: to.fullPath } })
    }
  }

  if (to.path === '/cart') {
    loading.setLoading(false)
    const cart = useCartStore()
    cart.openDrawer('cart')
    return next({ path: from.path && from.path !== '/cart' ? from.path : '/' })
  }

  if (to.path === '/checkout') {
    loading.setLoading(false)
    const cart = useCartStore()
    cart.openCheckout()
    return next({ path: from.path && from.path !== '/checkout' && from.path !== '/cart' ? from.path : '/' })
  }

  // If already logged in as admin visiting login, route straight to admin dashboard
  if (to.name === 'login' && token && user?.role === 'admin') {
    return next({ name: 'admin-dashboard' })
  }

  next()
})

// Dynamic Meta Tag Guard
router.afterEach((to) => {
  const BASE_URL = 'https://ahmad-cloths.vercel.app'
  // Remove trailing slash for consistency (except for root path)
  const cleanPath = to.path === '/' ? '/' : to.path.replace(/\/+$/, '')
  const canonicalUrl = `${BASE_URL}${cleanPath}`
  const DEFAULT_IMAGE = `${BASE_URL}/og-image.png`

  // Private routes that must never be indexed
  const PRIVATE_PATHS = [
    '/admin', '/checkout', '/cart', '/dashboard', '/favorites', '/invoice',
    '/track-order', '/reset-password', '/forgot-password', '/login', '/signup'
  ]
  const isPrivate = PRIVATE_PATHS.some(p => cleanPath.startsWith(p))
  const robotsSetting = to.meta.robots || (isPrivate ? 'noindex, nofollow' : 'index, follow')

  // Category-specific SEO overrides for /shop/:category
  const SHOP_SEO = {
    saya: {
      title: 'Saya Khaddar Unstitched Winter 2026 | Ahmad Cloth House',
      description: 'Shop 46 authentic Saya Khaddar 2P & 3P unstitched winter suits in Pakistan (PKR 1,799–3,499) with verified brand prices & nationwide COD.',
      keywords: 'Saya khaddar winter 2026, Saya unstitched 3 piece suit, Saya khaddar price Pakistan, Ahmad Cloth House Saya'
    },
    'maria.b': {
      title: 'Maria.B Winter Collection 2026 | Twill Linen & Velvet',
      description: 'Explore 39 original Maria.B Winter 2026 unstitched suits — M.Prints embroidered twill linen, khaddar & velvet luxury with nationwide COD.',
      keywords: 'Maria B winter collection 2026, Maria B M Prints twill linen, Maria B velvet unstitched Pakistan, Ahmad Cloth House'
    },
    'sana safinaz': {
      title: 'Sana Safinaz Winter 2026 | Mahay & Muzlin Unstitched',
      description: 'Buy 22 original Sana Safinaz Winter 2026 Mahay printed linen & Muzlin embroidered shawl suits with transparent PKR pricing & fast COD.',
      keywords: 'Sana Safinaz Mahay winter 2026, Sana Safinaz Muzlin winter 2026, Sana Safinaz unstitched suits Pakistan, Ahmad Cloth House'
    },
    khaddar: {
      title: '3 Piece Khaddar Winter Suits 2026 Pakistan | PKR 1,799+',
      description: 'Shop original 2P & 3P unstitched khaddar winter suits by Saya & Maria.B with real brand photos, verified PKR prices & nationwide COD.',
      keywords: 'khaddar suits Pakistan 2026, 3 piece unstitched khaddar, winter khaddar sale Pakistan, Ahmad Cloth House'
    },
    velvet: {
      title: 'Winter Velvet Unstitched Suits 2026 | Maria.B & Sana Safinaz',
      description: 'Discover luxury embroidered Pakistani winter velvet unstitched suits by Maria.B & Sana Safinaz for winter weddings & formals with COD.',
      keywords: 'Pakistani winter velvet suits 2026, Maria B velvet unstitched, Sana Safinaz velvet suit Pakistan, luxury velvet formal'
    },
    sale: {
      title: 'Winter Collection 2026 Sale — Up to 30% Off | Ahmad Cloth House',
      description: 'Save up to 30% on original Saya Khaddar, Maria.B & Sana Safinaz Winter 2026 unstitched suits with transparent compare-at PKR pricing & COD.',
      keywords: 'Pakistani winter collection sale 2026, Saya khaddar sale, Sana Safinaz Muzlin sale, unstitched winter sale Pakistan'
    },
    unstitched: {
      title: 'Unstitched Winter Suits 2026 Pakistan | 107+ Original Designs',
      description: 'Browse 107+ original 2-piece & 3-piece unstitched winter suits — khaddar, twill linen, muzlin & velvet with nationwide Cash on Delivery.',
      keywords: 'unstitched winter suits Pakistan 2026, 3 piece unstitched fabric, Saya Maria B Sana Safinaz unstitched, Ahmad Cloth House'
    }
  }

  const rawCat = to.name === 'shop' && to.params?.category ? decodeURIComponent(String(to.params.category)).trim() : ''
  const catSeo = rawCat ? SHOP_SEO[rawCat.toLowerCase()] : null

  // === Title, Description & Keywords ===
  const title = catSeo?.title || (rawCat ? `${rawCat} Winter Suits 2026 | Ahmad Cloth House` : (to.meta.title || 'Ahmad Cloth House | Winter Collection 2026 Suits Pakistan'))
  const description = catSeo?.description || to.meta.description || to.meta.desc || 'Shop 107+ original Winter Collection 2026 unstitched suits in Pakistan — Saya Khaddar, Maria.B & Sana Safinaz with verified PKR prices & nationwide COD.'
  const keywords = catSeo?.keywords || to.meta.keywords || 'Ahmad Cloth House, winter collection 2026 Pakistan, Saya khaddar, Maria B winter 2026, Sana Safinaz winter 2026, unstitched suits Pakistan'

  document.title = title

  // === Helper to set any meta tag ===
  const setMeta = (attrName, attrVal, contentVal) => {
    let el = document.querySelector(`meta[${attrName}="${attrVal}"]`)
    if (!el) {
      el = document.createElement('meta')
      el.setAttribute(attrName, attrVal)
      document.head.appendChild(el)
    }
    el.setAttribute('content', contentVal)
  }

  // === Standard Meta ===
  setMeta('name', 'description', description)
  setMeta('name', 'keywords', keywords)
  setMeta('name', 'robots', robotsSetting)

  // === Open Graph ===
  setMeta('property', 'og:title', title)
  setMeta('property', 'og:description', description)
  setMeta('property', 'og:url', canonicalUrl)
  setMeta('property', 'og:image', DEFAULT_IMAGE)
  setMeta('property', 'og:type', to.path.startsWith('/blog/') ? 'article' : 'website')

  // === Twitter ===
  setMeta('name', 'twitter:card', 'summary_large_image')
  setMeta('name', 'twitter:title', title)
  setMeta('name', 'twitter:description', description)
  setMeta('name', 'twitter:url', canonicalUrl)
  setMeta('name', 'twitter:image', DEFAULT_IMAGE)

  // === Canonical ===
  let canonical = document.querySelector('link[rel="canonical"]')
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.rel = 'canonical'
    document.head.appendChild(canonical)
  }
  canonical.setAttribute('href', canonicalUrl)

  // === Page JSON-LD Schema (from route meta) ===
  let schemaElement = document.querySelector('script[id="dynamic-schema"]')
  if (schemaElement) schemaElement.remove()
  const routeSchema = to.meta.schema || (to.name === 'shop' ? {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: title,
    description,
    url: canonicalUrl,
    isPartOf: { '@id': `${BASE_URL}/#website` }
  } : null)
  if (routeSchema) {
    const script = document.createElement('script')
    script.id = 'dynamic-schema'
    script.type = 'application/ld+json'
    script.text = JSON.stringify(routeSchema)
    document.head.appendChild(script)
  }

  // === BreadcrumbList Schema for all indexable pages ===
  const BREADCRUMB_SKIP = ['login', 'signup', 'admin-dashboard', 'dashboard', 'checkout', 'cart', 'notfound']
  if (!BREADCRUMB_SKIP.includes(to.name)) {
    let bcEl = document.querySelector('script[id="breadcrumb-schema"]')
    if (bcEl) bcEl.remove()

    const crumbs = [{ '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL }]

    if (to.path.startsWith('/shop')) {
      crumbs.push({ '@type': 'ListItem', position: 2, name: 'Shop', item: `${BASE_URL}/shop` })
      if (to.params?.category) {
        crumbs.push({ '@type': 'ListItem', position: 3, name: to.params.category, item: canonicalUrl })
      }
    } else if (to.path.startsWith('/blog/')) {
      crumbs.push({ '@type': 'ListItem', position: 2, name: 'Blog', item: `${BASE_URL}/blog` })
      crumbs.push({ '@type': 'ListItem', position: 3, name: document.title.split('|')[0].trim(), item: canonicalUrl })
    } else if (to.path !== '/') {
      const pageName = to.name ? to.name.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) : to.path
      crumbs.push({ '@type': 'ListItem', position: 2, name: pageName, item: canonicalUrl })
    }

    if (crumbs.length > 1) {
      const bcScript = document.createElement('script')
      bcScript.id = 'breadcrumb-schema'
      bcScript.type = 'application/ld+json'
      bcScript.text = JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs })
      document.head.appendChild(bcScript)
    }
  }

  // === Meta Pixel PageView ===
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', 'PageView')
  }

  // === Hide Loading Spinner ===
  const loading = useLoadingStore()
  loading.setLoading(false)
})

export default router