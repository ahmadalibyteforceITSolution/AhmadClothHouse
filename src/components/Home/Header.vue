<template>
  <header class="saya-header" id="top">
    <div class="saya-container saya-header-top">
      <div class="saya-header-left">
        <button
          type="button"
          class="saya-icon-btn"
          aria-label="Open menu"
          @click="filterStore.mobileMenuOpen = true"
        >
          <font-awesome-icon icon="fa-solid fa-bars" style="font-size:18px;" />
        </button>
        <a
          href="tel:+923244902607"
          class="saya-icon-btn"
          style="font-size:11px; letter-spacing:0.06em;"
        >
          <font-awesome-icon icon="fa-solid fa-phone" style="font-size:12px; color:var(--saya-green);" />
          <span>+92 324 4902607</span>
        </a>
      </div>

      <router-link to="/" class="saya-logo" aria-label="Ahmad Premium Fabrics Home" @click="goHomeReset">
        <span style="display:inline-flex; align-items:center; gap:10px;">
          <img
            src="/logo.png"
            alt="Ahmad Premium Fabrics Logo"
            style="width:36px; height:36px; object-fit:contain; border-radius:2px;"
          />
          <span style="display:flex; flex-direction:column; align-items:center; text-align:center;">
            <span class="saya-logo-urdu" lang="ur" dir="rtl">احمد پریمیم فیبرکس</span>
            <span class="saya-logo-sub">AHMAD PREMIUM FABRICS</span>
          </span>
        </span>
      </router-link>

      <div class="saya-header-right">
        <a
          class="saya-wa-header-pill"
          :href="waOrderHref"
          target="_blank"
          rel="noopener noreferrer"
        >
          <font-awesome-icon :icon="['fab', 'whatsapp']" style="font-size:14px;" />
          <span>WhatsApp Order</span>
        </a>
        <button
          type="button"
          class="saya-icon-btn"
          aria-label="Search winter suits"
          @click="focusSearch"
        >
          <font-awesome-icon icon="fa-solid fa-magnifying-glass" style="font-size:16px;" />
        </button>
        <button
          type="button"
          class="saya-icon-btn"
          aria-label="Open shopping bag"
          @click="cart.openDrawer('cart')"
        >
          <font-awesome-icon icon="fa-solid fa-bag-shopping" style="font-size:18px;" />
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
        <span style="display:inline-flex; align-items:center; gap:8px;">
          <img src="/logo.png" alt="Ahmad Cloth House" style="width:26px; height:26px; object-fit:contain;" />
          <span>Ahmad Cloth House</span>
        </span>
        <button
          type="button"
          class="saya-icon-btn"
          aria-label="Close menu"
          @click="filterStore.mobileMenuOpen = false"
        >
          <font-awesome-icon icon="fa-solid fa-xmark" style="font-size:18px;" />
        </button>
      </div>
      <ul class="saya-mobile-drawer-links">
        <li><button type="button" @click="quickFilter('all')">All Winter ({{ BRAND_COUNTS.all }})</button></li>
        <li><button type="button" @click="quickFilter('Saya')">Saya Khaddar ({{ BRAND_COUNTS.Saya }})</button></li>
        <li><button type="button" @click="quickFilter('Maria.B')">Maria.B Winter ({{ BRAND_COUNTS['Maria.B'] }})</button></li>
        <li><button type="button" @click="quickFilter('Sana Safinaz')">Sana Safinaz ({{ BRAND_COUNTS['Sana Safinaz'] }})</button></li>
        <li><button type="button" style="color:var(--sale-burgundy);" @click="quickFilter('sale')">Winter Sale Upto 30%</button></li>
        <li><a href="#price-guide" @click.prevent="scrollToSection('price-guide')">Wholesale &amp; Price Guide</a></li>
        <li><router-link to="/about" @click="filterStore.mobileMenuOpen = false">About Our Boutique</router-link></li>
        <li><router-link to="/contact" @click="filterStore.mobileMenuOpen = false">Store Locator (Lahore)</router-link></li>
        <li>
          <a href="tel:+923244902607" style="color:var(--saya-green);">
            <font-awesome-icon icon="fa-solid fa-phone" style="margin-right:6px;" />
            Call +92 324 4902607
          </a>
        </li>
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
