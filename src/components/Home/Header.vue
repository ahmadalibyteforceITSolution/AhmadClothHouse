<template>
  <header class="saya-header" id="top">
    <div class="saya-container saya-header-top">
      <div class="saya-header-left">
        <button
          type="button"
          class="saya-icon-btn"
          aria-label="Open menu"
          style="font-size:20px;"
          @click="filterStore.mobileMenuOpen = true"
        >&#9776;</button>
        <a
          href="tel:+923244902607"
          class="saya-icon-btn"
          style="font-size:11px; letter-spacing:0.06em;"
        >+92 324 4902607</a>
      </div>

      <router-link to="/" class="saya-logo" aria-label="Ahmad Cloth House Home" @click="goHomeReset">
        <span class="saya-logo-main">AHMAD CLOTH</span>
        <span class="saya-logo-sub">HOUSE · WINTER STUDIO</span>
      </router-link>

      <div class="saya-header-right">
        <a
          class="saya-wa-header-pill"
          :href="waOrderHref"
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp Order
        </a>
        <button
          type="button"
          class="saya-icon-btn"
          aria-label="Search winter suits"
          style="font-size:16px;"
          @click="focusSearch"
        >&#128269;</button>
        <button
          type="button"
          class="saya-icon-btn"
          aria-label="Open shopping bag"
          style="font-size:18px;"
          @click="cart.openDrawer('cart')"
        >
          <span aria-hidden="true">&#128717;</span>
          <span class="saya-bag-count">{{ cart.totalItems }}</span>
        </button>
      </div>
    </div>

    <!-- Row 2: Centered Brand Category Tabs -->
    <nav class="saya-tn-tops" aria-label="Winter Brand Categories">
      <ul class="saya-tn-tops-list">
        <li>
          <button
            type="button"
            class="saya-top-tab"
            :class="{ 'is-active': filterStore.brand === 'all' }"
            @click="selectBrand('all')"
          >ALL WINTER ({{ BRAND_COUNTS.all }})</button>
        </li>
        <li>
          <button
            type="button"
            class="saya-top-tab"
            :class="{ 'is-active': filterStore.brand === 'Saya' }"
            @click="selectBrand('Saya')"
          >SAYA KHADDAR ({{ BRAND_COUNTS.Saya }})</button>
        </li>
        <li>
          <button
            type="button"
            class="saya-top-tab"
            :class="{ 'is-active': filterStore.brand === 'Maria.B' }"
            @click="selectBrand('Maria.B')"
          >MARIA.B ({{ BRAND_COUNTS['Maria.B'] }})</button>
        </li>
        <li>
          <button
            type="button"
            class="saya-top-tab"
            :class="{ 'is-active': filterStore.brand === 'Sana Safinaz' }"
            @click="selectBrand('Sana Safinaz')"
          >SANA SAFINAZ ({{ BRAND_COUNTS['Sana Safinaz'] }})</button>
        </li>
      </ul>
    </nav>

    <!-- Row 3: Collection Sub-Row -->
    <div class="saya-tn-sub">
      <ul class="saya-tn-sub-list">
        <li><button type="button" class="saya-sub-link" @click="quickFilter('all')">WINTER '26</button></li>
        <li><button type="button" class="saya-sub-link" @click="quickFilter('khaddar-3p')">KHADDAR 3 PIECE</button></li>
        <li><button type="button" class="saya-sub-link" @click="quickFilter('pashmina')">PASHMINA DUPATTA</button></li>
        <li><button type="button" class="saya-sub-link" @click="quickFilter('twill-linen')">TWILL LINEN</button></li>
        <li><button type="button" class="saya-sub-link" @click="quickFilter('muzlin')">MUZLIN WINTER</button></li>
        <li><button type="button" class="saya-sub-link" @click="quickFilter('velvet')">WINTER VELVET</button></li>
        <li><button type="button" class="saya-sub-link saya-sub-link--sale" @click="quickFilter('sale')">WINTER SALE UPTO 30%</button></li>
        <li><a href="#price-guide" class="saya-sub-link" @click.prevent="scrollToSection('price-guide')">PRICE GUIDE &amp; LEADS</a></li>
      </ul>
    </div>

    <!-- Mobile Slide Drawer -->
    <div
      v-if="filterStore.mobileMenuOpen"
      class="saya-backdrop"
      @click="filterStore.mobileMenuOpen = false"
    ></div>
    <aside
      class="saya-mobile-drawer"
      :class="{ 'is-open': filterStore.mobileMenuOpen }"
      aria-label="Mobile menu"
    >
      <div class="saya-mobile-drawer-head">
        <span>Ahmad Cloth House</span>
        <button
          type="button"
          class="saya-icon-btn"
          aria-label="Close menu"
          style="font-size:20px;"
          @click="filterStore.mobileMenuOpen = false"
        >&times;</button>
      </div>
      <ul class="saya-mobile-drawer-links">
        <li><button type="button" @click="quickFilter('all')">All Winter ({{ BRAND_COUNTS.all }})</button></li>
        <li><button type="button" @click="quickFilter('Saya')">Saya Khaddar ({{ BRAND_COUNTS.Saya }})</button></li>
        <li><button type="button" @click="quickFilter('Maria.B')">Maria.B Winter ({{ BRAND_COUNTS['Maria.B'] }})</button></li>
        <li><button type="button" @click="quickFilter('Sana Safinaz')">Sana Safinaz ({{ BRAND_COUNTS['Sana Safinaz'] }})</button></li>
        <li><button type="button" style="color:var(--sale-burgundy);" @click="quickFilter('sale')">Winter Sale Upto 30%</button></li>
        <li><a href="#price-guide" @click.prevent="scrollToSection('price-guide')">Wholesale &amp; Price Guide</a></li>
        <li><a href="tel:+923244902607">Call +92 324 4902607</a></li>
      </ul>
    </aside>
  </header>
</template>

<script setup>
import { useRouter, useRoute } from 'vue-router'
import { useCartStore } from '../../stores/cart'
import { useCatalogFilterStore } from '../../stores/catalogFilter'
import { BRAND_COUNTS, waUrl } from '../../constants/winterCatalog'

const router = useRouter()
const route = useRoute()
const cart = useCartStore()
const filterStore = useCatalogFilterStore()

const waOrderHref = waUrl('Assalam-o-Alaikum Ahmad Cloth House, I want to order from your Winter Collection 2026.')

function ensureCatalogRoute() {
  if (route.path !== '/' && !route.path.startsWith('/shop')) {
    return router.push('/')
  }
  return Promise.resolve()
}

function goHomeReset() {
  filterStore.resetAll()
}

async function selectBrand(brand) {
  filterStore.setBrand(brand)
  await ensureCatalogRoute()
  const col = document.getElementById('winter-collection')
  if (col) col.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

async function quickFilter(type) {
  filterStore.applyQuickFilter(type)
  await ensureCatalogRoute()
  const col = document.getElementById('winter-collection')
  if (col) col.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

async function scrollToSection(id) {
  filterStore.mobileMenuOpen = false
  await ensureCatalogRoute()
  setTimeout(() => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, 60)
}

async function focusSearch() {
  await ensureCatalogRoute()
  setTimeout(() => {
    const input = document.getElementById('sayaSearchInput')
    if (input) {
      input.scrollIntoView({ behavior: 'smooth', block: 'center' })
      input.focus()
    }
  }, 60)
}
</script>
