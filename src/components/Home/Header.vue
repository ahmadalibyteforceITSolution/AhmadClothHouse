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
          class="saya-icon-btn saya-header-phone"
          style="font-size:11px; letter-spacing:0.06em;"
        >
          <font-awesome-icon icon="fa-solid fa-phone" style="font-size:12px; color:var(--saya-green);" />
          <span>+92 324 4902607</span>
        </a>
      </div>

      <router-link to="/" class="saya-logo" aria-label="Ahmad Premium Fabrics Home" @click="goHomeReset">
        <span style="display:inline-flex; align-items:center; gap:8px;">
          <img
            src="/logo.png"
            alt="Ahmad Premium Fabrics Logo"
            class="saya-logo-img"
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

    <!-- Row 2: Centered Brand Category Tabs (Crawlable Hub Links) -->
    <nav class="saya-tn-tops" aria-label="Winter Brand Categories">
      <ul class="saya-tn-tops-list">
        <li>
          <router-link
            to="/shop"
            class="saya-top-tab"
            :class="{ 'is-active': filterStore.brand === 'all' && route.path !== '/blog' && route.path !== '/about' && route.path !== '/contact' }"
            @click="filterStore.setBrand('all')"
          >ALL WINTER</router-link>
        </li>
        <li>
          <router-link
            to="/shop/Saya"
            class="saya-top-tab"
            :class="{ 'is-active': filterStore.brand === 'Saya' }"
            @click="filterStore.setBrand('Saya')"
          >SAYA KHADDAR</router-link>
        </li>
        <li>
          <router-link
            to="/shop/Maria.B"
            class="saya-top-tab"
            :class="{ 'is-active': filterStore.brand === 'Maria.B' }"
            @click="filterStore.setBrand('Maria.B')"
          >MARIA.B</router-link>
        </li>
        <li>
          <router-link
            to="/shop/Sana%20Safinaz"
            class="saya-top-tab"
            :class="{ 'is-active': filterStore.brand === 'Sana Safinaz' }"
            @click="filterStore.setBrand('Sana Safinaz')"
          >SANA SAFINAZ</router-link>
        </li>
      </ul>
    </nav>

    <!-- Row 3: Collection Sub-Row -->
    <div class="saya-tn-sub">
      <ul class="saya-tn-sub-list">
        <li><router-link to="/shop/Unstitched" class="saya-sub-link" @click="filterStore.applyQuickFilter('all')">WINTER '26</router-link></li>
        <li><router-link to="/shop/Khaddar" class="saya-sub-link" @click="filterStore.applyQuickFilter('khaddar-3p')">KHADDAR 3 PIECE</router-link></li>
        <li><button type="button" class="saya-sub-link" @click="quickFilter('pashmina')">PASHMINA DUPATTA</button></li>
        <li><button type="button" class="saya-sub-link" @click="quickFilter('twill-linen')">TWILL LINEN</button></li>
        <li><button type="button" class="saya-sub-link" @click="quickFilter('muzlin')">MUZLIN WINTER</button></li>
        <li><router-link to="/shop/Velvet" class="saya-sub-link" @click="filterStore.applyQuickFilter('velvet')">WINTER VELVET</router-link></li>
        <li><router-link to="/shop/Sale" class="saya-sub-link saya-sub-link--sale" @click="filterStore.applyQuickFilter('sale')">WINTER SALE UPTO 30%</router-link></li>
        <li><router-link to="/blog" class="saya-sub-link">STYLE JOURNAL</router-link></li>
        <li><router-link to="/about" class="saya-sub-link">ABOUT</router-link></li>
        <li><router-link to="/contact" class="saya-sub-link">CONTACT</router-link></li>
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
        <li><router-link to="/shop" @click="filterStore.setBrand('all'); filterStore.mobileMenuOpen = false">All Winter Suits</router-link></li>
        <li><router-link to="/shop/Saya" @click="filterStore.setBrand('Saya'); filterStore.mobileMenuOpen = false">Saya Khaddar</router-link></li>
        <li><router-link to="/shop/Maria.B" @click="filterStore.setBrand('Maria.B'); filterStore.mobileMenuOpen = false">Maria.B Winter</router-link></li>
        <li><router-link to="/shop/Sana%20Safinaz" @click="filterStore.setBrand('Sana Safinaz'); filterStore.mobileMenuOpen = false">Sana Safinaz</router-link></li>
        <li><router-link to="/shop/Khaddar" @click="filterStore.applyQuickFilter('khaddar-3p'); filterStore.mobileMenuOpen = false">3 Piece Khaddar</router-link></li>
        <li><router-link to="/shop/Velvet" @click="filterStore.applyQuickFilter('velvet'); filterStore.mobileMenuOpen = false">Winter Velvet</router-link></li>
        <li><router-link to="/shop/Sale" style="color:var(--sale-burgundy);" @click="filterStore.applyQuickFilter('sale'); filterStore.mobileMenuOpen = false">Winter Sale Upto 30%</router-link></li>
        <li><router-link to="/blog" @click="filterStore.mobileMenuOpen = false">Fashion Style Journal</router-link></li>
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
