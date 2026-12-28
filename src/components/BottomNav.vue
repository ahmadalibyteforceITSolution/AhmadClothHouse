<template>
  <nav class="saya-bottom-bar" aria-label="Quick store actions">
    <button type="button" class="saya-bottom-item" @click="scrollTop">
      <span>&#8593;</span>
      <span>Top</span>
    </button>
    <button type="button" class="saya-bottom-item" @click="toggleFilter">
      <span>&#9776;</span>
      <span>Filter</span>
    </button>
    <button type="button" class="saya-bottom-item" @click="cart.openDrawer('cart')">
      <span>&#128717; ({{ cart.totalItems }})</span>
      <span>Bag</span>
    </button>
    <a
      class="saya-bottom-item saya-bottom-item--wa"
      :href="waHref"
      target="_blank"
      rel="noopener noreferrer"
    >
      <span>&#9993;</span>
      <span>WhatsApp</span>
    </a>
    <button type="button" class="saya-bottom-item" @click="focusSearch">
      <span>&#128269;</span>
      <span>Search</span>
    </button>
  </nav>
</template>

<script setup>
import { useRouter, useRoute } from 'vue-router'
import { useCartStore } from '../stores/cart'
import { useCatalogFilterStore } from '../stores/catalogFilter'
import { waUrl } from '../constants/winterCatalog'

const router = useRouter()
const route = useRoute()
const cart = useCartStore()
const filterStore = useCatalogFilterStore()

const waHref = waUrl('Assalam-o-Alaikum Ahmad Cloth House, I want to order from your Winter Collection 2026.')

function scrollTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

async function toggleFilter() {
  if (route.path !== '/' && !route.path.startsWith('/shop')) {
    await router.push('/')
  }
  filterStore.toggleFilterPanel()
  setTimeout(() => {
    const el = document.getElementById('winter-collection')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, 60)
}

async function focusSearch() {
  if (route.path !== '/' && !route.path.startsWith('/shop')) {
    await router.push('/')
  }
  setTimeout(() => {
    const input = document.getElementById('sayaSearchInput')
    if (input) {
      input.scrollIntoView({ behavior: 'smooth', block: 'center' })
      input.focus()
    }
  }, 60)
}
</script>
