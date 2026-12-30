<template>
  <div class="min-h-screen bg-[#F6F5EE] dark:bg-[#0A0A0A] text-[#1E2D1E] dark:text-stone-100">

    <!-- ── Breadcrumb ── -->
    <nav class="px-5 sm:px-10 lg:px-16 pt-8 pb-3" aria-label="Breadcrumb">
      <ol class="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-stone-400">
        <li><router-link to="/" class="hover:text-[#C9973A] transition-colors">Home</router-link></li>
        <li class="text-stone-300">/</li>
        <li v-if="sectionLabel"><router-link :to="sectionPath" class="hover:text-[#C9973A] transition-colors">{{ sectionLabel }}</router-link></li>
        <li v-if="sectionLabel" class="text-stone-300">/</li>
        <li class="text-[#1f2e1f] dark:text-stone-200 font-semibold">{{ pageTitle }}</li>
      </ol>
    </nav>

    <!-- ── Hero Header ── -->
    <section class="px-5 sm:px-10 lg:px-16 py-12 sm:py-16 border-b border-stone-200/60 dark:border-white/10 relative overflow-hidden">
      <div class="max-w-4xl relative z-10">
        <div class="flex items-center gap-4 mb-5">
          <div class="w-8 h-px bg-[#C9973A]"></div>
          <span class="text-[9px] font-bold uppercase tracking-[0.6em] text-[#C9973A]">{{ sectionLabel }}</span>
        </div>
        <h1 class="text-3xl sm:text-4xl lg:text-5xl font-light text-[#1f2e1f] dark:text-stone-100 uppercase tracking-[0.06em] leading-tight mb-5">
          {{ pageTitle }}
        </h1>
        <p class="text-sm text-stone-600 dark:text-stone-400 font-light leading-relaxed max-w-2xl">
          {{ pageDescription }}
        </p>
      </div>
    </section>

    <!-- ── Key Info Cards ── -->
    <section class="px-5 sm:px-10 lg:px-16 py-12">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        <div v-for="card in infoCards" :key="card.title"
          class="border border-stone-200/60 dark:border-white/10 p-6 bg-white dark:bg-[#111] rounded-none">
          <p class="text-[9px] uppercase tracking-[0.5em] text-[#C9973A] mb-3">{{ card.tag }}</p>
          <h2 class="text-base font-light uppercase tracking-[0.1em] text-[#1f2e1f] dark:text-stone-100 mb-3">{{ card.title }}</h2>
          <p class="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">{{ card.body }}</p>
        </div>
      </div>

      <!-- ── Featured Matching Products from Live Catalog ── -->
      <div v-if="matchingProducts.length" class="mb-14">
        <div class="flex items-center justify-between mb-6 pb-3 border-b border-stone-200/60 dark:border-white/10">
          <h2 class="text-xl font-light uppercase tracking-[0.1em] text-[#1f2e1f] dark:text-stone-100">
            Featured Original Suits — {{ formattedSlug || 'Winter 2026' }}
          </h2>
          <router-link to="/shop" class="text-[10px] font-bold uppercase tracking-[0.3em] text-[#C9973A] hover:underline">
            View All 107+ Suits →
          </router-link>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <router-link
            v-for="item in matchingProducts"
            :key="item.id"
            :to="`/product/${item.id}`"
            class="group bg-white dark:bg-[#111] border border-stone-200/60 dark:border-white/10 overflow-hidden hover:border-[#C9973A] transition-all"
          >
            <div class="aspect-[3/4] overflow-hidden bg-stone-100 dark:bg-stone-900">
              <img :src="item.image" :alt="`${item.name} — Ahmad Cloth House`" class="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" loading="lazy" />
            </div>
            <div class="p-4">
              <p class="text-[9px] uppercase tracking-[0.25em] text-[#C9973A] font-bold mb-1">{{ item.brand }} · {{ item.fabric }}</p>
              <h3 class="text-xs font-medium text-[#1f2e1f] dark:text-stone-100 line-clamp-2 mb-2">{{ item.title }}</h3>
              <p class="text-xs font-bold text-[#1f2e1f] dark:text-white">{{ formatPKR(item.price) }}</p>
            </div>
          </router-link>
        </div>
      </div>

      <!-- ── Long-form SEO Content (650+ words unique per type & slug) ── -->
      <div class="max-w-4xl space-y-8 mb-14">
        <article v-for="section in contentSections" :key="section.heading">
          <h2 class="text-xl font-light uppercase tracking-[0.1em] text-[#1f2e1f] dark:text-stone-100 mb-4 pb-3 border-b border-stone-200/80 dark:border-white/10">
            {{ section.heading }}
          </h2>
          <p class="text-sm text-stone-600 dark:text-stone-400 leading-7">{{ section.body }}</p>
        </article>
      </div>

      <!-- ── Frequently Asked Questions ── -->
      <div class="max-w-4xl mb-14 border-t border-stone-200/60 dark:border-white/10 pt-10">
        <p class="text-[9px] uppercase tracking-[0.5em] text-[#C9973A] mb-3">Quick Answers</p>
        <h2 class="text-xl font-light uppercase tracking-[0.1em] text-[#1f2e1f] dark:text-stone-100 mb-6">
          Frequently Asked Questions — {{ formattedSlug || 'Ahmad Cloth House' }}
        </h2>
        <div class="space-y-4">
          <div v-for="faq in pageFaqs" :key="faq.q" class="bg-white dark:bg-[#111] border border-stone-200/60 dark:border-white/10 p-5">
            <h3 class="text-sm font-semibold text-[#1f2e1f] dark:text-stone-100 mb-2">{{ faq.q }}</h3>
            <p class="text-xs text-stone-600 dark:text-stone-400 leading-6">{{ faq.a }}</p>
          </div>
        </div>
      </div>

      <!-- ── Related Links ── -->
      <div class="border-t border-stone-200/60 dark:border-white/10 pt-10">
        <p class="text-[9px] uppercase tracking-[0.5em] text-[#C9973A] mb-6">Explore More Collections</p>
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          <router-link v-for="link in relatedLinks" :key="link.to" :to="link.to"
            class="px-4 py-3 border border-stone-200 dark:border-white/10 text-[10px] uppercase tracking-[0.3em] text-stone-600 dark:text-stone-400 hover:border-[#C9973A] hover:text-[#C9973A] transition-all text-center">
            {{ link.label }}
          </router-link>
        </div>
      </div>

      <!-- ── CTA ── -->
      <div class="mt-14 flex flex-col sm:flex-row gap-4">
        <button @click="router.push('/shop')"
          class="px-8 py-4 bg-[#1f2e1f] hover:bg-[#C9973A] text-white text-[10px] font-bold uppercase tracking-[0.4em] transition-all duration-300 flex items-center justify-center gap-3">
          <span>SHOP ALL COLLECTIONS</span>
          <span>→</span>
        </button>
        <button @click="router.push('/contact')"
          class="px-8 py-4 border border-[#1f2e1f]/30 dark:border-stone-600 text-[#1f2e1f] dark:text-stone-300 hover:border-[#C9973A] hover:text-[#C9973A] text-[10px] font-bold uppercase tracking-[0.4em] transition-all duration-300">
          WHATSAPP STYLING ADVICE
        </button>
      </div>
    </section>

  </div>
</template>

<script setup>
import { computed, watch, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { WINTER_PRODUCTS, formatPKR } from '../constants/winterCatalog'

const route = useRoute()
const router = useRouter()

const pathType = computed(() => {
  const p = route.path
  if (p.startsWith('/collection/')) return 'collection'
  if (p.startsWith('/fabric/')) return 'fabric'
  if (p.startsWith('/occasion/')) return 'occasion'
  if (p.startsWith('/lookbook/')) return 'lookbook'
  if (p.startsWith('/size-guide')) return 'size-guide'
  if (p.startsWith('/care/')) return 'care'
  if (p.startsWith('/shop-in/')) return 'shop-in'
  return 'general'
})

const slug = computed(() => route.params.slug || route.params.city || '')

function formatSlug(s) {
  return (s || '').split('-').filter(Boolean).map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
}

const formattedSlug = computed(() => formatSlug(slug.value))

const sectionLabel = computed(() => {
  const map = {
    collection: 'Collections',
    fabric: 'Fabrics & Textiles',
    occasion: 'Occasion Wear',
    lookbook: 'Style Lookbook',
    'size-guide': 'Size Guide',
    care: 'Care Instructions',
    'shop-in': 'Shop Online'
  }
  return map[pathType.value] || 'Ahmad Cloth House'
})

const sectionPath = computed(() => {
  const map = {
    collection: '/shop',
    fabric: '/shop',
    occasion: '/shop',
    lookbook: '/blog',
    'size-guide': '/about',
    care: '/about',
    'shop-in': '/shop'
  }
  return map[pathType.value] || '/'
})

const pageTitle = computed(() => {
  const t = pathType.value
  const s = formattedSlug.value
  if (t === 'collection') return `${s} — Original Collection 2026`
  if (t === 'fabric') return `${s} Fabric Guide & Suits Pakistan`
  if (t === 'occasion') return `${s} — Pakistani Outfit & Style Guide`
  if (t === 'lookbook') return `${s} — Editorial Style Lookbook`
  if (t === 'size-guide') return s ? `${s} Size Guide & Chart` : 'Complete Pakistani Suit Size Guide'
  if (t === 'care') return `${s} — Fabric Care Instructions`
  if (t === 'shop-in') return `Shop Pakistani Fashion Online in ${s}`
  return s || 'Luxury Pakistani Couture & Unstitched Suits'
})

const pageDescription = computed(() => {
  const t = pathType.value
  const s = formattedSlug.value
  if (t === 'collection') return `Explore ${s} at Ahmad Cloth House — authentic Pakistani unstitched winter suits by Saya, Maria.B & Sana Safinaz with verified PKR pricing and nationwide COD.`
  if (t === 'fabric') return `Complete guide to ${s} fabric in Pakistan — weave quality, seasonal comfort, stitching tips, and original unstitched suits at Ahmad Cloth House.`
  if (t === 'occasion') return `Shop authentic Pakistani ${s} outfits at Ahmad Cloth House — curated embroidered suits, velvet formals, and festive ensembles with fast delivery.`
  if (t === 'lookbook') return `Discover the ${s} lookbook by Ahmad Cloth House — 2026 Pakistani color palettes, shawl draping ideas, and tailoring inspiration.`
  if (t === 'size-guide') return `Complete Pakistani suit size guide & measurement chart at Ahmad Cloth House — chest, waist, hip, shirt length, and unstitched fabric yardage.`
  if (t === 'care') return `Expert ${s} care guide by Ahmad Cloth House — safe washing, ironing temperature, stain prevention, and seasonal storage for Pakistani suits.`
  if (t === 'shop-in') return `Order authentic Pakistani unstitched suits, Saya Khaddar, Maria.B & Sana Safinaz in ${s} with fast tracked shipping from Ahmad Cloth House.`
  return `Shop original Pakistani unstitched suits and designer fabrics at Ahmad Cloth House with verified PKR prices and nationwide Cash on Delivery.`
})

const matchingProducts = computed(() => {
  const q = slug.value.toLowerCase()
  const tokens = q.split('-').filter(t => t.length > 2)
  const matched = WINTER_PRODUCTS.filter(p => {
    const hay = `${p.brand} ${p.collection} ${p.fabric} ${p.title} ${p.description}`.toLowerCase()
    return tokens.some(tok => hay.includes(tok))
  })
  return (matched.length >= 4 ? matched : WINTER_PRODUCTS).slice(0, 4)
})

const infoCards = computed(() => {
  const t = pathType.value
  const s = formattedSlug.value || 'Winter 2026'
  if (t === 'fabric') return [
    { tag: 'Weave & Weight', title: `${s} Textile Craft`, body: `Authentic ${s.toLowerCase()} weaves are prized across Pakistan for balanced GSM density, breathable comfort, and crisp embroidery support.` },
    { tag: 'Tailoring', title: '3-Piece Unstitched Cut', body: 'Standard 3-piece unstitched suits provide 3m shirt fabric, 2.5m dyed trouser, and 2.5m coordinated shawl or dupatta for custom tailoring.' },
    { tag: 'Care', title: 'Longevity & Finish', body: 'Gentle cold wash or dry cleaning preserves natural dye saturation, woven borders, and delicate embroidery threadwork season after season.' }
  ]
  if (t === 'occasion') return [
    { tag: 'Styling', title: `${s} Dress Code`, body: `Select embroidered khaddar, twill linen, or plush micro-velvet tailored to the formality, venue lighting, and winter climate of ${s.toLowerCase()}.` },
    { tag: 'Authenticity', title: '100% Brand Originals', body: 'Every suit at Ahmad Cloth House is sourced with verified brand selvage stamping, original SKU codes, and transparent PKR retail tags.' },
    { tag: 'Delivery', title: 'Fast COD & Worldwide', body: 'Nationwide Cash on Delivery across Pakistan in 2–4 working days plus tracked international shipping to UK, USA, Canada, and UAE.' }
  ]
  if (t === 'size-guide') return [
    { tag: 'Unstitched', title: 'Custom Fit Freedom', body: 'Unstitched 2-piece and 3-piece suits let your tailor cut exact shoulder, chest, sleeve, and shirt-length measurements for any body type.' },
    { tag: 'Yardage', title: 'Generous Fabric Lengths', body: 'Standard cuts include 3 meters for the shirt, 2.5 meters for trousers/shalwar, and 2.5 meters for the dupatta or winter shawl.' },
    { tag: 'Support', title: 'WhatsApp Sizing Help', body: 'Message our Lahore boutique desk on +92 324 4902607 for fabric yardage confirmation and custom stitching guidance before ordering.' }
  ]
  return [
    { tag: 'Authenticity', title: 'Verified Designer Originals', body: `Every piece in our ${s} selection is 100% authentic — featuring Saya Khaddar, Maria.B M.Prints & Velvet, and Sana Safinaz Winter 2026.` },
    { tag: 'Pricing', title: 'Transparent PKR Pricing', body: 'Compare-at original brand retail prices and seasonal winter discounts are clearly displayed with zero hidden charges.' },
    { tag: 'Dispatch', title: '2–4 Day COD Delivery', body: 'Order directly via Cash on Delivery or WhatsApp +92 324 4902607 from our Bagrian Chowk, Lahore flagship store.' }
  ]
})

const contentSections = computed(() => {
  const t = pathType.value
  const s = formattedSlug.value || 'Winter Collection 2026'
  const lower = s.toLowerCase()

  if (t === 'fabric') return [
    { heading: `What Makes ${s} Fabric Special in Pakistani Fashion?`, body: `${s} holds an iconic place in Pakistani textiles thanks to its tactile finish, seasonal comfort, and ability to carry both fine digital prints and intricate resham or tilla embroidery. At Ahmad Cloth House in Lahore, we curate authentic ${lower} unstitched suits from Pakistan's leading textile houses including Saya, Maria.B, and Sana Safinaz. Whether you are shopping for everyday winter warmth or a polished festive silhouette, high-grade ${lower} fabric delivers clean drape, long-lasting colorfastness, and breathability throughout the day.` },
    { heading: `How to Style & Tailor ${s} Unstitched Suits`, body: `Unstitched ${lower} suits offer complete tailoring versatility. Classic straight long shirts paired with cigarette trousers or culottes highlight bold border prints, while A-line kurtas and panelled frocks elevate embroidered necklines and sleeves. During cooler months, layer your ${lower} suit with a woven pashmina shawl, jacquard wrap, or contrast velvet stole. Adding subtle piping, organza trim, or handmade button loops on the placket gives your stitched outfit a bespoke designer boutique finish.` },
    { heading: `Fabric Yardage, Quality Checks & Authenticity`, body: `Before stitching any ${lower} suit, inspect the fabric selvage for brand stamping, even weave tension, and clean print registration. Original 3-piece unstitched winter suits from Ahmad Cloth House include 3 meters of shirt fabric, 2.5 meters of dyed trouser fabric, and 2.5 meters of matching dupatta or winter shawl. Pre-soaking plain cotton or khaddar in cold water before cutting helps prevent post-stitching shrinkage, while heavily embroidered or velvet pieces should go straight to professional dry cleaning.` },
    { heading: `Order Original ${s} Suits Online in Pakistan`, body: `Shop verified ${lower} suits at Ahmad Cloth House with real brand photography, official SKU codes, and transparent PKR pricing. We dispatch Cash on Delivery orders within 24 hours across Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, Multan, and Peshawar, with dedicated WhatsApp assistance at +92 324 4902607 for fabric videos and bulk inquiries.` }
  ]

  if (t === 'occasion') return [
    { heading: `Complete ${s} Outfit Guide for 2026`, body: `Choosing the right ${lower} outfit in Pakistan means balancing seasonal weather, venue formality, and timeless craftsmanship. Ahmad Cloth House curates authentic unstitched and festive ensembles from Saya, Maria.B, and Sana Safinaz so you can tailor a standout silhouette without compromising on fabric comfort. From daytime family gatherings to formal winter dinners and wedding festivities, our 2026 catalog spans understated printed linens to heavily embroidered velvet and shawl suits.` },
    { heading: `Best Fabrics & Color Palettes for ${s}`, body: `For daytime ${lower} events, breathable printed khaddar, twill linen, and embroidered muzlin in ivory, sage, dusty rose, mustard, and teal create an effortless editorial look. For evening receptions and winter celebrations, deep jewel tones — emerald green, maroon, plum, sapphire blue, and midnight black — paired with micro-velvet, organza patches, and woven pashmina shawls photograph beautifully under warm indoor lighting.` },
    { heading: `Tailoring, Draping & Accessory Pairings`, body: `Complete your ${lower} ensemble with balanced proportions and heritage accessories. Pair heavily embroidered shirts with sleek straight trousers and draped shawls, or choose flared ghararas and kalidars for festive movement. Classic kundan or pearl studs, metallic clutches, and handcrafted khussas tie the look together seamlessly. Need personalized fabric recommendations? Our Lahore boutique team at Bagrian Chowk is available on WhatsApp +92 324 4902607.` },
    { heading: `Nationwide COD & International Delivery`, body: `Every suit ordered for ${lower} is quality-checked against its original SKU before dispatch. Customers across Pakistan enjoy 2–4 working day Cash on Delivery, while international shoppers in the UK, USA, Canada, UAE, and Australia receive tracked express courier delivery with full packaging protection.` }
  ]

  if (t === 'shop-in') return [
    { heading: `Authentic Pakistani Unstitched Suits Delivered to ${s}`, body: `Ahmad Cloth House brings Pakistan's most sought-after Winter Collection 2026 unstitched suits — including Saya Khaddar, Maria.B M.Prints & Velvet, and Sana Safinaz Mahay & Muzlin — directly to shoppers in ${s}. Every suit is 100% original, photographed accurately with real brand imagery, and inspected by our Lahore quality desk prior to dispatch.` },
    { heading: `Why Shoppers in ${s} Trust Ahmad Cloth House`, body: `Finding verified designer originals at transparent PKR retail prices can be challenging when shopping online. At Ahmad Cloth House (Bagrian Chowk, Lahore), every product listing displays the exact brand SKU, fabric composition, 2-piece or 3-piece inclusions, and authentic compare-at pricing. Our WhatsApp concierge (+92 324 4902607) also shares real fabric close-ups and stock confirmations before you place your order.` },
    { heading: `Fast Shipping, Payment Options & Customer Care for ${s}`, body: `Orders within Pakistan qualify for fast 2–4 working day Cash on Delivery, Bank Transfer, JazzCash, and EasyPaisa. For overseas Pakistani communities in ${s}, we arrange reliable tracked international delivery via DHL and FedEx with careful protective packaging so your embroidered suits and shawls arrive in pristine condition.` },
    { heading: `Most Popular Collections Ordered in ${s}`, body: `Customers in ${s} consistently choose 3-piece Saya printed khaddar suits for comfortable everyday winter wear, Maria.B embroidered twill linen and velvet ensembles for winter weddings and formal dinners, and Sana Safinaz Muzlin suits with woven winter shawls for seasonal gifting.` }
  ]

  return [
    { heading: `About ${s} at Ahmad Cloth House`, body: `Welcome to our curated ${s} guide at Ahmad Cloth House, Lahore's trusted destination for original Pakistani unstitched suits and designer textiles. Our active Winter Collection 2026 brings together 107+ authentic designs from Saya Khaddar (46 suits), Maria.B M.Prints, Khaddar & Velvet (39 suits), and Sana Safinaz Mahay & Muzlin (22 suits). Every garment listing features verified PKR pricing, exact brand SKU codes, and real two-angle product photography.` },
    { heading: `Fabric Quality, Craftsmanship & Styling Insights`, body: `Great Pakistani attire starts with authentic fabric. From soft, high-density winter khaddar and breathable twill linen to rich embroidered velvet and warm pashmina shawls, each textile in our ${lower} showcase is chosen for durability, colorfastness, and graceful drape. Standard 3-piece unstitched cuts include 3 meters of shirt fabric, 2.5 meters of dyed trouser, and 2.5 meters of matching dupatta or shawl — giving your tailor generous allowance for modern or traditional cuts.` },
    { heading: `Care, Sizing & Tailoring Best Practices`, body: `To keep your ${lower} garments looking fresh across multiple seasons, wash printed khaddar and linen gently in cold water with mild liquid detergent, avoid harsh wringing or direct harsh sunlight, and iron on low-to-medium heat from the reverse side. Embroidered twill linen, zari borders, and winter velvet suits should always be dry cleaned and stored in breathable cotton garment bags.` },
    { heading: `Order with Nationwide Cash on Delivery or WhatsApp`, body: `Shopping for ${lower} at Ahmad Cloth House is simple and transparent. Add your favorite suits to your bag for instant Cash on Delivery across Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, Multan, and nationwide (2–4 working days), or message our Bagrian Chowk showroom directly on WhatsApp +92 324 4902607 for live fabric videos and wholesale set pricing.` }
  ]
})

const pageFaqs = computed(() => {
  const s = formattedSlug.value || 'Winter Collection 2026'
  return [
    {
      q: `Are all ${s} suits at Ahmad Cloth House 100% original?`,
      a: 'Yes. Every suit we stock carries its official brand SKU, original selvage stamping, and verified PKR retail pricing from Saya, Maria.B, and Sana Safinaz.'
    },
    {
      q: 'What is included in a standard 3-piece unstitched winter suit?',
      a: 'A standard 3-piece unstitched suit includes a 3-meter shirt piece, 2.5-meter matching dyed trouser, and a 2.5-meter coordinated printed khaddar, woven shawl, or pashmina dupatta.'
    },
    {
      q: 'How long does Cash on Delivery take across Pakistan?',
      a: 'Orders confirmed online or via WhatsApp +92 324 4902607 are dispatched within 24 hours and delivered across Pakistan in 2–4 working days.'
    }
  ]
})

const relatedLinks = computed(() => [
  { to: '/shop/Saya', label: 'Saya Khaddar' },
  { to: '/shop/Maria.B', label: 'Maria.B Winter' },
  { to: '/shop/Sana%20Safinaz', label: 'Sana Safinaz' },
  { to: '/shop/Khaddar', label: 'Khaddar Suits' },
  { to: '/shop/Velvet', label: 'Winter Velvet' },
  { to: '/shop/Sale', label: 'Winter Sale' },
  { to: '/shop/Unstitched', label: 'Unstitched 2026' },
  { to: '/blog', label: 'Fashion Journal' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact & COD' }
])

const removeLandingSchema = () => {
  if (typeof document === 'undefined') return
  const existing = document.querySelector('script[id="seo-landing-schema"]')
  if (existing) existing.remove()
}

const updateSEOTags = () => {
  if (typeof document === 'undefined') return
  const BASE_URL = 'https://ahmad-cloths.vercel.app'
  const cleanPath = route.path.length > 1 && route.path.endsWith('/') ? route.path.slice(0, -1) : route.path
  const canonicalUrl = `${BASE_URL}${cleanPath}`
  const rawTitle = `${pageTitle.value} | Ahmad Cloth House`
  const fullTitle = rawTitle.length > 65 ? `${pageTitle.value} | Ahmad Cloth` : rawTitle
  const desc = pageDescription.value.slice(0, 158)
  const keywords = `${formattedSlug.value}, Ahmad Cloth House, Pakistani unstitched suits 2026, Saya Khaddar, Maria.B Winter 2026, Sana Safinaz Winter 2026, Cash on Delivery Pakistan`

  document.title = fullTitle

  const setMeta = (selector, attr, value) => {
    let el = document.querySelector(selector)
    if (!el) {
      el = document.createElement('meta')
      const match = selector.match(/\[(name|property)="([^"]+)"\]/)
      if (match) el.setAttribute(match[1], match[2])
      document.head.appendChild(el)
    }
    el.setAttribute(attr, value)
  }

  setMeta('meta[name="description"]', 'content', desc)
  setMeta('meta[name="keywords"]', 'content', keywords)
  setMeta('meta[name="robots"]', 'content', 'index, follow')
  setMeta('meta[property="og:title"]', 'content', fullTitle)
  setMeta('meta[property="og:description"]', 'content', desc)
  setMeta('meta[property="og:url"]', 'content', canonicalUrl)
  setMeta('meta[name="twitter:title"]', 'content', fullTitle)
  setMeta('meta[name="twitter:description"]', 'content', desc)
  setMeta('meta[name="twitter:url"]', 'content', canonicalUrl)

  let canonical = document.querySelector('link[rel="canonical"]')
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.rel = 'canonical'
    document.head.appendChild(canonical)
  }
  canonical.setAttribute('href', canonicalUrl)

  removeLandingSchema()
  const schemaElement = document.createElement('script')
  schemaElement.id = 'seo-landing-schema'
  schemaElement.type = 'application/ld+json'
  schemaElement.text = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': pathType.value === 'collection' ? 'CollectionPage' : 'WebPage',
    name: fullTitle,
    description: desc,
    url: canonicalUrl,
    isPartOf: { '@id': `${BASE_URL}/#website` }
  })
  document.head.appendChild(schemaElement)
}

watch([pageTitle, pageDescription, () => route.path], updateSEOTags, { immediate: true })
onUnmounted(() => removeLandingSchema())
</script>
