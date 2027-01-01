<template>
  <div v-if="post" class="blog-detail-page bg-white text-[#4B4A4A] min-h-screen pb-20">
    <!-- Reading Progress Bar -->
    <div class="fixed top-0 left-0 right-0 h-[3px] bg-transparent z-50 pointer-events-none">
      <div class="h-full bg-[#1A1A1A] transition-all duration-150" :style="{ width: `${readingProgress}%` }"></div>
    </div>

    <!-- Clean Unified Storefront Masthead -->
    <header class="bg-[#F7F7F7] border-b border-[#E8E8E8] py-10 sm:py-14">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Breadcrumb -->
        <nav class="flex flex-wrap items-center gap-2 text-[11px] text-[#6E6E6E] uppercase tracking-widest mb-6" aria-label="Breadcrumb">
          <router-link to="/" class="hover:text-[#1A1A1A] transition-colors">Home</router-link>
          <span>/</span>
          <router-link to="/blog" class="hover:text-[#1A1A1A] transition-colors">Style Journal</router-link>
          <span>/</span>
          <span class="text-[#1A1A1A] font-semibold">{{ post.category }}</span>
        </nav>

        <!-- Category + Date -->
        <div class="flex flex-wrap items-center gap-3 mb-4">
          <span class="bg-[#1A1A1A] text-white text-[10px] font-semibold uppercase tracking-[0.15em] px-3 py-1">
            {{ post.category }}
          </span>
          <time :datetime="isoPublishedDate" class="text-xs text-[#6E6E6E] font-medium">{{ post.date }}</time>
          <span class="text-[#E8E8E8]">&middot;</span>
          <span class="text-xs text-[#6E6E6E] font-medium">{{ readTimeMinutes }} min read</span>
        </div>

        <!-- Single Clear H1 -->
        <h1 class="text-2xl sm:text-4xl lg:text-[42px] font-semibold text-[#1A1A1A] leading-tight tracking-tight mb-4">
          {{ post.title }}
        </h1>

        <p v-if="post.summary" class="text-sm sm:text-base text-[#6E6E6E] leading-relaxed max-w-3xl mb-5">
          {{ post.summary }}
        </p>

        <!-- Byline -->
        <div class="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#E8E8E8] text-xs text-[#6E6E6E]">
          <div class="flex items-center gap-2.5">
            <img src="/logo.png" alt="Ahmad Cloth House" class="w-7 h-7 object-contain border border-[#E8E8E8] bg-white p-0.5" />
            <span>By <strong class="text-[#1A1A1A]">{{ post.author || 'Ahmad Cloth House Editorial' }}</strong></span>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-[10px] uppercase tracking-widest font-semibold">Share:</span>
            <a
              :href="getShareLink('whatsapp')"
              target="_blank"
              rel="noopener noreferrer"
              class="w-8 h-8 border border-[#E8E8E8] bg-white text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white flex items-center justify-center text-xs transition-colors"
              aria-label="Share on WhatsApp"
            >
              <font-awesome-icon :icon="['fab', 'whatsapp']" />
            </a>
            <a
              :href="getShareLink('facebook')"
              target="_blank"
              rel="noopener noreferrer"
              class="w-8 h-8 border border-[#E8E8E8] bg-white text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white flex items-center justify-center text-xs transition-colors"
              aria-label="Share on Facebook"
            >
              <font-awesome-icon :icon="['fab', 'facebook-f']" />
            </a>
            <a
              :href="getShareLink('instagram')"
              target="_blank"
              rel="noopener noreferrer"
              class="w-8 h-8 border border-[#E8E8E8] bg-white text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white flex items-center justify-center text-xs transition-colors"
              aria-label="Visit Instagram"
            >
              <font-awesome-icon :icon="['fab', 'instagram']" />
            </a>
          </div>
        </div>
      </div>
    </header>

    <!-- Main 2-Column Editorial + Ecommerce Sidebar Layout -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">

        <!-- LEFT: Main Article Column (8 cols) -->
        <main class="lg:col-span-8">
          <!-- Clean Framed Hero Image -->
          <figure class="mb-10 border border-[#E8E8E8] bg-[#F7F7F7] overflow-hidden">
            <img
              :src="post.image || DEFAULT_FALLBACK_IMAGE"
              :alt="post.title"
              class="w-full max-h-[540px] object-contain mx-auto bg-[#F7F7F7]"
              loading="eager"
              @error="(e) => e.target.src = DEFAULT_FALLBACK_IMAGE"
            />
            <figcaption class="px-4 py-2.5 border-t border-[#E8E8E8] bg-white text-[11px] text-[#6E6E6E] flex items-center justify-between">
              <span>{{ post.category }} · Winter Collection 2026</span>
              <span>Ahmad Cloth House · Lahore</span>
            </figcaption>
          </figure>

          <!-- Parsed Article Body -->
          <article class="article-body text-[#4B4A4A]">
            <div v-html="parsedContent" class="article-content"></div>
          </article>

          <!-- Storefront Editorial Note -->
          <div class="my-10 p-6 sm:p-8 bg-[#F7F7F7] border border-[#E8E8E8] border-l-4 border-l-[#1A1A1A]">
            <p class="text-[10px] font-bold uppercase tracking-[0.25em] text-[#6E6E6E] mb-2">Ahmad Cloth House Authenticity Promise</p>
            <p class="text-sm sm:text-base text-[#1A1A1A] leading-relaxed font-medium">
              Every unstitched winter suit at Ahmad Cloth House (Bagrian Chowk, Lahore) is 100% original, verified by official brand SKU, real two-angle product photography, and transparent PKR pricing with 2 to 4 working day Cash on Delivery across Pakistan.
            </p>
          </div>

          <!-- Shop The Collection Banner -->
          <div class="my-10 p-6 sm:p-8 bg-[#1A1A1A] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <span class="text-[10px] font-semibold uppercase tracking-[0.25em] text-stone-400 block mb-1.5">Winter Collection 2026</span>
              <h2 class="text-xl sm:text-2xl font-semibold text-white mb-1">Shop 107+ Original Unstitched Suits</h2>
              <p class="text-xs sm:text-sm text-stone-300 max-w-md">
                Saya Khaddar, Maria.B M.Prints &amp; Velvet, and Sana Safinaz Mahay &amp; Muzlin with nationwide Cash on Delivery.
              </p>
            </div>
            <router-link
              to="/shop"
              class="shrink-0 px-6 py-3 bg-white text-[#1A1A1A] hover:bg-[#F7F7F7] text-xs font-bold uppercase tracking-[0.15em] transition-colors no-underline"
            >
              Shop All Suits →
            </router-link>
          </div>

          <!-- Brand Hub Interlinks -->
          <div class="pt-6 border-t border-[#E8E8E8]">
            <p class="text-[10px] font-bold uppercase tracking-[0.25em] text-[#6E6E6E] mb-3">Shop By Brand &amp; Fabric</p>
            <div class="flex flex-wrap gap-2">
              <router-link to="/shop/Saya" class="px-3.5 py-2 border border-[#E8E8E8] bg-white hover:border-[#1A1A1A] text-[11px] font-semibold uppercase tracking-wider text-[#1A1A1A] transition-colors no-underline">Saya Khaddar</router-link>
              <router-link to="/shop/Maria.B" class="px-3.5 py-2 border border-[#E8E8E8] bg-white hover:border-[#1A1A1A] text-[11px] font-semibold uppercase tracking-wider text-[#1A1A1A] transition-colors no-underline">Maria.B Winter</router-link>
              <router-link to="/shop/Sana%20Safinaz" class="px-3.5 py-2 border border-[#E8E8E8] bg-white hover:border-[#1A1A1A] text-[11px] font-semibold uppercase tracking-wider text-[#1A1A1A] transition-colors no-underline">Sana Safinaz</router-link>
              <router-link to="/shop/Khaddar" class="px-3.5 py-2 border border-[#E8E8E8] bg-white hover:border-[#1A1A1A] text-[11px] font-semibold uppercase tracking-wider text-[#1A1A1A] transition-colors no-underline">3P Khaddar</router-link>
              <router-link to="/shop/Velvet" class="px-3.5 py-2 border border-[#E8E8E8] bg-white hover:border-[#1A1A1A] text-[11px] font-semibold uppercase tracking-wider text-[#1A1A1A] transition-colors no-underline">Winter Velvet</router-link>
              <router-link to="/shop/Sale" class="px-3.5 py-2 border border-[#B01C2E] bg-white hover:bg-[#B01C2E] hover:text-white text-[11px] font-semibold uppercase tracking-wider text-[#B01C2E] transition-colors no-underline">Winter Sale</router-link>
              <router-link to="/blog" class="px-3.5 py-2 border border-[#E8E8E8] bg-[#F7F7F7] hover:border-[#1A1A1A] text-[11px] font-semibold uppercase tracking-wider text-[#1A1A1A] transition-colors no-underline">← All Journal Articles</router-link>
            </div>
          </div>
        </main>

        <!-- RIGHT: Sticky Ecommerce Shop Sidebar (4 cols) -->
        <aside class="lg:col-span-4 lg:sticky lg:top-6 space-y-6">
          <!-- Featured Suits Widget -->
          <div class="border border-[#E8E8E8] bg-white p-5">
            <div class="flex items-center justify-between pb-3 mb-4 border-b border-[#E8E8E8]">
              <h2 class="text-xs font-bold uppercase tracking-[0.18em] text-[#1A1A1A]">Shop Winter 2026</h2>
              <router-link to="/shop" class="text-[11px] font-semibold text-[#6E6E6E] hover:text-[#1A1A1A] no-underline">View All →</router-link>
            </div>
            <div class="space-y-4">
              <router-link
                v-for="item in sidebarProducts"
                :key="item.id"
                :to="`/product/${item.id}`"
                class="group flex items-center gap-3.5 no-underline text-inherit pb-3.5 border-b border-[#E8E8E8] last:border-b-0 last:pb-0"
              >
                <div class="w-16 h-20 shrink-0 bg-[#F7F7F7] border border-[#E8E8E8] overflow-hidden">
                  <img :src="item.image" :alt="item.name" class="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                </div>
                <div class="min-w-0 flex-1">
                  <p class="text-[10px] font-semibold uppercase tracking-wider text-[#6E6E6E] mb-0.5">{{ item.brand }} · {{ item.fabric }}</p>
                  <p class="text-xs font-semibold text-[#1A1A1A] line-clamp-2 group-hover:underline mb-1">{{ item.title }}</p>
                  <p class="text-xs font-bold text-[#1A1A1A]">PKR {{ Number(item.price || 0).toLocaleString('en-PK') }}</p>
                </div>
              </router-link>
            </div>
          </div>

          <!-- WhatsApp Direct Concierge Card -->
          <div class="border border-[#E8E8E8] bg-[#F7F7F7] p-5 space-y-3">
            <p class="text-[10px] font-bold uppercase tracking-[0.2em] text-[#6E6E6E]">Direct Lahore Desk</p>
            <h3 class="text-sm font-semibold text-[#1A1A1A]">Need Fabric Videos or COD Booking?</h3>
            <p class="text-xs text-[#6E6E6E] leading-relaxed">
              Message Ahmad Cloth House on WhatsApp for live daylight fabric videos, wholesale rates, or instant Cash on Delivery across Pakistan.
            </p>
            <a
              href="https://wa.me/923244902607?text=Assalam-o-Alaikum%20Ahmad%20Cloth%20House%2C%20I%20read%20your%20blog%20and%20want%20to%20order%20from%20Winter%20Collection%202026."
              target="_blank"
              rel="noopener noreferrer"
              class="w-full py-3 px-4 bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors no-underline"
            >
              <font-awesome-icon :icon="['fab', 'whatsapp']" class="text-sm" />
              <span>WhatsApp +92 324 4902607</span>
            </a>
          </div>
        </aside>

      </div>
    </div>

    <!-- Related Articles (100% Crawlable router-link Cards) -->
    <section v-if="relatedPosts.length" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-12 border-t border-[#E8E8E8]">
      <div class="flex items-center justify-between mb-8">
        <div>
          <p class="text-[10px] font-bold uppercase tracking-[0.25em] text-[#6E6E6E] mb-1">Keep Reading</p>
          <h2 class="text-xl sm:text-2xl font-semibold text-[#1A1A1A] uppercase tracking-wider">More From The Journal</h2>
        </div>
        <router-link to="/blog" class="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] hover:underline no-underline">
          All Articles →
        </router-link>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <article
          v-for="rel in relatedPosts"
          :key="rel.id || rel.slug"
          class="group border border-[#E8E8E8] bg-white hover:border-[#1A1A1A] transition-colors flex flex-col"
        >
          <router-link :to="`/blog/${rel.slug}`" class="flex flex-col flex-1 no-underline text-inherit">
            <div class="aspect-[16/10] overflow-hidden bg-[#F7F7F7] relative">
              <img
                :src="rel.image || DEFAULT_FALLBACK_IMAGE"
                :alt="rel.title"
                class="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
                @error="(e) => e.target.src = DEFAULT_FALLBACK_IMAGE"
              />
              <span class="absolute top-3 left-3 bg-[#1A1A1A]/90 text-white text-[9px] font-semibold uppercase tracking-wider px-2.5 py-1">
                {{ rel.category }}
              </span>
            </div>
            <div class="p-5 flex-1 flex flex-col justify-between">
              <div>
                <div class="flex items-center gap-2 text-[10px] uppercase tracking-wider text-[#6E6E6E] mb-2">
                  <span>{{ rel.date }}</span>
                  <span>·</span>
                  <span class="truncate">{{ rel.author || 'Ahmad Cloth House' }}</span>
                </div>
                <h3 class="text-sm font-semibold text-[#1A1A1A] leading-snug line-clamp-2 group-hover:underline mb-3">
                  {{ rel.title }}
                </h3>
              </div>
              <div class="pt-3 border-t border-[#E8E8E8] flex items-center justify-between text-[11px] font-bold text-[#1A1A1A] uppercase tracking-wider">
                <span>Read Article</span>
                <span class="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>
          </router-link>
        </article>
      </div>
    </section>
  </div>

  <!-- Article Not Found State -->
  <div v-else class="min-h-screen flex flex-col items-center justify-center bg-white px-6 text-center">
    <div class="w-12 h-px bg-[#1A1A1A] mb-6"></div>
    <span class="text-[10px] font-bold uppercase tracking-[0.35em] text-[#6E6E6E] mb-3">404 · Style Journal</span>
    <h1 class="text-2xl sm:text-3xl font-semibold text-[#1A1A1A] uppercase tracking-wider mb-4">
      Article Not Found
    </h1>
    <p class="text-xs sm:text-sm text-[#6E6E6E] max-w-md leading-relaxed mb-8">
      The fashion guide you are looking for is no longer available or the link has changed.
    </p>
    <router-link
      to="/blog"
      class="px-8 py-3.5 bg-[#1A1A1A] text-white text-xs font-bold uppercase tracking-[0.2em] hover:bg-black transition-colors no-underline"
    >
      Browse All Articles
    </router-link>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { blogs as staticBlogs } from '../data/blogs'
import { useProductsStore } from '../stores/products'

const route = useRoute()
const productStore = useProductsStore()

const DEFAULT_FALLBACK_IMAGE = 'https://ahmad-cloths.vercel.app/og-image.png'
const readingProgress = ref(0)

const updateReadingProgress = () => {
  if (typeof window === 'undefined') return
  const scrollTop = window.scrollY
  const docHeight = document.documentElement.scrollHeight - window.innerHeight
  if (docHeight > 0) {
    readingProgress.value = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100))
  }
}

onMounted(() => {
  productStore.fetchProducts()
  window.addEventListener('scroll', updateReadingProgress, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateReadingProgress)
  if (typeof document !== 'undefined') {
    const bs = document.querySelector('script[id="blog-schema"]')
    if (bs) bs.remove()
  }
})

const post = computed(() => {
  const staticPost = staticBlogs.find(b => b.slug === route.params.slug)
  if (!staticPost) return null

  const relatedProduct = productStore.products.find(p =>
    p.category?.toLowerCase() === staticPost.category?.toLowerCase() ||
    p.parentCategory?.toLowerCase() === staticPost.category?.toLowerCase()
  )

  return {
    ...staticPost,
    image: relatedProduct?.image || productStore.products[0]?.image || staticPost.image || DEFAULT_FALLBACK_IMAGE
  }
})

const toIsoDate = (dateStr) => {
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

const isoPublishedDate = computed(() => toIsoDate(post.value?.date))

const readTimeMinutes = computed(() => {
  if (!post.value?.content) return 4
  const words = String(post.value.content).trim().split(/\s+/).length
  return Math.max(2, Math.round(words / 220))
})

const sidebarProducts = computed(() => {
  const list = productStore.products || []
  if (!post.value) return list.slice(0, 4)
  const hay = `${post.value.title} ${post.value.category}`.toLowerCase()
  let filtered = list
  if (hay.includes('maria')) filtered = list.filter(p => p.brand === 'Maria.B')
  else if (hay.includes('sana')) filtered = list.filter(p => p.brand === 'Sana Safinaz')
  else if (hay.includes('saya') || hay.includes('khaddar')) filtered = list.filter(p => p.brand === 'Saya')
  else if (hay.includes('velvet')) filtered = list.filter(p => p.fabric?.toLowerCase().includes('velvet'))
  return (filtered.length >= 4 ? filtered : list).slice(0, 4)
})

const injectBlogMeta = (p) => {
  if (!p || typeof document === 'undefined') return

  const BASE_URL = 'https://ahmad-cloths.vercel.app'
  const pageUrl = `${BASE_URL}/blog/${p.slug}`.replace(/\/+$/, '')
  const rawTitle = `${p.title}, Ahmad Cloth House`
  const pageTitle = rawTitle.length > 64 ? `${p.title.slice(0, 44).trim()}, Ahmad Cloth House` : rawTitle
  const baseSummary = (p.summary || '').trim()
  const catLabel = (p.category || 'Pakistani fashion').trim()
  const descSuffix = `Explore this ${/guide$/i.test(catLabel) ? catLabel : `${catLabel} guide`} on Ahmad Cloth House with 2026 unstitched fabric tips and verified PKR prices.`
  const rawDesc = baseSummary.length >= 120
    ? baseSummary
    : (baseSummary
        ? `${baseSummary.replace(/[.!?]+$/, '')}. ${descSuffix}`
        : `Read ${p.title} on the Ahmad Cloth House Journal. ${descSuffix}`)
  const pageDesc = rawDesc.length > 155 ? `${rawDesc.slice(0, 152).replace(/[\s,.;:-]+$/, '')}...` : rawDesc
  const pageImage = typeof p.image === 'string' && p.image.startsWith('http')
    ? p.image
    : `${BASE_URL}/og-image.png`

  document.title = pageTitle

  const setMeta = (selector, attr, value) => {
    let el = document.querySelector(selector)
    if (!el) {
      el = document.createElement('meta')
      const attrMatch = selector.match(/\[(name|property)="([^"]+)"\]/)
      if (attrMatch) el.setAttribute(attrMatch[1], attrMatch[2])
      document.head.appendChild(el)
    }
    el.setAttribute(attr, value)
  }

  const isoDate = toIsoDate(p.date)

  setMeta('meta[name="description"]', 'content', pageDesc)
  setMeta('meta[name="robots"]', 'content', 'index, follow')
  setMeta('meta[name="keywords"]', 'content', `${p.category}, Pakistani fashion 2026, ${p.title}, Ahmad Cloth House, unstitched winter suits`)
  setMeta('meta[property="og:title"]', 'content', pageTitle)
  setMeta('meta[property="og:description"]', 'content', pageDesc)
  setMeta('meta[property="og:url"]', 'content', pageUrl)
  setMeta('meta[property="og:image"]', 'content', pageImage)
  setMeta('meta[property="og:type"]', 'content', 'article')
  setMeta('meta[property="article:published_time"]', 'content', isoDate)
  setMeta('meta[property="article:modified_time"]', 'content', isoDate)
  setMeta('meta[name="twitter:title"]', 'content', pageTitle)
  setMeta('meta[name="twitter:description"]', 'content', pageDesc)
  setMeta('meta[name="twitter:url"]', 'content', pageUrl)
  setMeta('meta[name="twitter:image"]', 'content', pageImage)

  let canonical = document.querySelector('link[rel="canonical"]')
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.rel = 'canonical'
    document.head.appendChild(canonical)
  }
  canonical.setAttribute('href', pageUrl)

  let schema = document.querySelector('script[id="blog-schema"]')
  if (schema) schema.remove()
  schema = document.createElement('script')
  schema.id = 'blog-schema'
  schema.type = 'application/ld+json'
  schema.text = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: p.title,
    description: pageDesc,
    image: pageImage,
    url: pageUrl,
    datePublished: isoDate,
    dateModified: isoDate,
    author: {
      '@type': 'Person',
      name: p.author || 'Ahmad Cloth House Editorial'
    },
    publisher: {
      '@type': 'Organization',
      name: 'Ahmad Cloth House',
      logo: {
        '@type': 'ImageObject',
        url: `${BASE_URL}/logo.png`
      }
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': pageUrl
    },
    articleSection: p.category,
    keywords: `Pakistani fashion, ${p.category}, Ahmad Cloth House, unstitched suits`
  })
  document.head.appendChild(schema)
}

watch(post, (p) => {
  if (p) {
    injectBlogMeta(p)
  } else if (typeof document !== 'undefined') {
    document.title = 'Article Not Found, Ahmad Cloth House'
    let robots = document.querySelector('meta[name="robots"]')
    if (!robots) {
      robots = document.createElement('meta')
      robots.setAttribute('name', 'robots')
      document.head.appendChild(robots)
    }
    robots.setAttribute('content', 'noindex, nofollow')
  }
}, { immediate: true })

const parsedContent = computed(() => {
  if (!post.value) return ''
  const rawContent = post.value.content || ''
  const lines = rawContent.split('\n')
  const html = []
  let inList = false
  let listType = null
  let inTable = false
  let tableRows = []

  const closeList = () => {
    if (inList) {
      html.push(`</${listType}>`)
      inList = false
      listType = null
    }
  }

  const closeTable = () => {
    if (inTable) {
      if (tableRows.length > 0) {
        html.push('<div class="overflow-x-auto my-8 border border-[#E8E8E8]">')
        html.push('<table class="min-w-full divide-y divide-[#E8E8E8] text-sm">')
        const headerCells = tableRows[0]
        html.push('<thead class="bg-[#F7F7F7]"><tr>')
        headerCells.forEach(cell => {
          html.push(`<th class="px-4 py-3 text-left text-xs font-bold text-[#1A1A1A] uppercase tracking-wider">${cell}</th>`)
        })
        html.push('</tr></thead>')
        html.push('<tbody class="divide-y divide-[#E8E8E8] bg-white text-xs sm:text-sm">')
        for (let i = 1; i < tableRows.length; i++) {
          if (tableRows[i].some(cell => cell.trim().startsWith('---') || cell.trim().endsWith('---'))) continue
          html.push('<tr class="hover:bg-[#F7F7F7] transition-colors">')
          tableRows[i].forEach(cell => {
            html.push(`<td class="px-4 py-3 text-[#4B4A4A]">${cell}</td>`)
          })
          html.push('</tr>')
        }
        html.push('</tbody></table></div>')
      }
      tableRows = []
      inTable = false
    }
  }

  const parseInline = (text) => {
    let parsed = text.replace(/\*\*(.*?)\*\*/g, '<strong class="text-[#1A1A1A] font-semibold">$1</strong>')
    parsed = parsed.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (match, linkText, url) => {
      const isInternal = url.startsWith('/')
      if (isInternal) {
        return `<a href="${url}" class="text-[#1A1A1A] underline underline-offset-4 font-semibold hover:opacity-75 transition-opacity">${linkText}</a>`
      }
      return `<a href="${url}" target="_blank" rel="noopener noreferrer" class="text-[#1A1A1A] underline underline-offset-4 font-semibold hover:opacity-75 transition-opacity">${linkText}</a>`
    })
    return parsed
  }

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim()
    if (!line) {
      closeList()
      closeTable()
      continue
    }

    if (line.startsWith('### ')) {
      closeList()
      closeTable()
      html.push(`<h3 class="text-base sm:text-lg font-semibold text-[#1A1A1A] mt-7 mb-2.5">${parseInline(line.substring(4))}</h3>`)
      continue
    }
    if (line.startsWith('## ') || line.startsWith('# ')) {
      closeList()
      closeTable()
      const headingText = line.startsWith('## ') ? line.substring(3) : line.substring(2)
      html.push(`<h2 class="text-xl sm:text-2xl font-semibold text-[#1A1A1A] mt-10 mb-3.5 pb-2 border-b border-[#E8E8E8]">${parseInline(headingText)}</h2>`)
      continue
    }
    if (line.startsWith('> ')) {
      closeList()
      closeTable()
      html.push(`<blockquote class="border-l-4 border-[#1A1A1A] bg-[#F7F7F7] px-5 py-4 my-6 italic text-[#1A1A1A] text-sm sm:text-base">${parseInline(line.substring(2))}</blockquote>`)
      continue
    }
    if (line.startsWith('|')) {
      closeList()
      inTable = true
      const cells = line.split('|').map(c => c.trim()).filter((c, idx, arr) => idx > 0 && idx < arr.length - 1)
      tableRows.push(cells.map(c => parseInline(c)))
      continue
    } else {
      closeTable()
    }

    const unorderedMatch = line.match(/^[-*]\s+(.*)/)
    if (unorderedMatch) {
      if (inList && listType !== 'ul') closeList()
      if (!inList) {
        inList = true
        listType = 'ul'
        html.push('<ul class="list-disc pl-6 my-5 space-y-2 text-[#4B4A4A] text-sm sm:text-base leading-relaxed">')
      }
      html.push(`<li>${parseInline(unorderedMatch[1])}</li>`)
      continue
    }

    const orderedMatch = line.match(/^(\d+)\.\s+(.*)/)
    if (orderedMatch) {
      if (inList && listType !== 'ol') closeList()
      if (!inList) {
        inList = true
        listType = 'ol'
        html.push('<ol class="list-decimal pl-6 my-5 space-y-2 text-[#4B4A4A] text-sm sm:text-base leading-relaxed">')
      }
      html.push(`<li>${parseInline(orderedMatch[2])}</li>`)
      continue
    }

    closeList()
    closeTable()
    html.push(`<p class="text-sm sm:text-[15px] text-[#4B4A4A] leading-7 my-4">${parseInline(line)}</p>`)
  }

  closeList()
  closeTable()
  return html.join('\n')
})

const relatedPosts = computed(() => {
  if (!post.value) return []
  const currentIdx = staticBlogs.findIndex(b => b.slug === post.value.slug)
  const others = staticBlogs.filter(b => b.slug !== post.value.slug)
  const sameCategory = others.filter(b => b.category === post.value.category)
  const pool = sameCategory.length >= 3 ? sameCategory : others
  const start = currentIdx >= 0 ? currentIdx % Math.max(1, pool.length - 2) : 0
  return pool.slice(start, start + 3).map((b, idx) => ({
    ...b,
    image: productStore.products[(idx + Math.max(0, currentIdx)) % Math.max(1, productStore.products.length)]?.image || b.image || DEFAULT_FALLBACK_IMAGE
  }))
})

const getShareLink = (platform) => {
  if (typeof window === 'undefined') return '#'
  const url = encodeURIComponent(window.location.href)
  const title = encodeURIComponent(post.value?.title || '')
  if (platform === 'facebook') return `https://www.facebook.com/sharer/sharer.php?u=${url}`
  if (platform === 'whatsapp') return `https://api.whatsapp.com/send?text=${title}%20${url}`
  if (platform === 'instagram') return 'https://www.instagram.com/ahmadclothfabrics_aroma/'
  return '#'
}
</script>
