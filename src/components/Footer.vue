<template>
  <footer class="saya-footer">
    <div class="saya-container">
      <div class="saya-footer-grid">
        <div>
          <h3>Ahmad Cloth House</h3>
          <p style="margin:0 0 10px;">
            Original Winter Unstitched Studio — {{ BRAND_COUNTS.all }} authentic Saya Khaddar, Maria.B M.Prints &amp; Velvet, and Sana Safinaz Mahay &amp; Muzlin Winter 2026 suits with verified PKR pricing.
          </p>
          <p style="margin:0 0 6px; color:var(--heading-color); font-weight:600;">
            WhatsApp &amp; Call: <a href="tel:+923244902607">+92 324 4902607</a>
          </p>
          <p style="margin:0; font-size:12px;">
            Bagrian Chowk, Near Afzal Electronics, Lahore, Pakistan
          </p>
        </div>

        <div>
          <h3>Winter Collections</h3>
          <ul>
            <li><a href="#winter-collection" @click.prevent="filterTo('Saya')">Saya Khaddar ({{ BRAND_COUNTS.Saya }})</a></li>
            <li><a href="#winter-collection" @click.prevent="filterTo('Maria.B')">Maria.B Winter ({{ BRAND_COUNTS['Maria.B'] }})</a></li>
            <li><a href="#winter-collection" @click.prevent="filterTo('Sana Safinaz')">Sana Safinaz ({{ BRAND_COUNTS['Sana Safinaz'] }})</a></li>
            <li><a href="#winter-collection" @click.prevent="filterTo('sale')">Winter Sale Upto 30%</a></li>
          </ul>
        </div>

        <div>
          <h3>Customer Care</h3>
          <ul>
            <li><a href="#price-guide" @click.prevent="scrollTo('price-guide')">Original PKR Price Guide</a></li>
            <li><a href="#lead-desk" @click.prevent="scrollTo('lead-desk')">Wholesale &amp; Bulk Leads</a></li>
            <li><a href="#faq" @click.prevent="scrollTo('faq')">Shipping &amp; 7-Day Exchange</a></li>
            <li><a href="https://wa.me/923244902607" target="_blank" rel="noopener noreferrer">Track Order on WhatsApp</a></li>
          </ul>
        </div>

        <div>
          <h3>Winter Alerts Signup</h3>
          <p style="margin:0;">Get instant WhatsApp alerts for new Maria.B, Sana Safinaz &amp; Khaddar winter drops.</p>
          <form class="saya-newsletter-row" @submit.prevent="joinVipAlerts">
            <label for="vipContactInput" class="sr-only">Your WhatsApp number or email</label>
            <input
              id="vipContactInput"
              v-model="vipContact"
              type="text"
              required
              placeholder="WhatsApp number or email"
            />
            <button type="submit">Join</button>
          </form>
        </div>
      </div>

      <div class="saya-footer-bottom">
        <span>&copy; 2026 Ahmad Cloth House. All Rights Reserved.</span>
        <span>All Orders &amp; Leads: +92 324 4902607 (0324-4902607)</span>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useCatalogFilterStore } from '../stores/catalogFilter'
import { BRAND_COUNTS, waUrl } from '../constants/winterCatalog'

const router = useRouter()
const route = useRoute()
const filterStore = useCatalogFilterStore()
const vipContact = ref('')

async function ensureHome() {
  if (route.path !== '/' && !route.path.startsWith('/shop')) {
    await router.push('/')
  }
}

async function filterTo(type) {
  filterStore.applyQuickFilter(type)
  await ensureHome()
  setTimeout(() => {
    const el = document.getElementById('winter-collection')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, 50)
}

async function scrollTo(id) {
  await ensureHome()
  setTimeout(() => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, 50)
}

function joinVipAlerts() {
  if (!vipContact.value.trim()) return
  const msg = `Assalam-o-Alaikum Ahmad Cloth House! Please add me (${vipContact.value.trim()}) to your Winter Collection 2026 New Arrivals & Sale alerts.`
  window.open(waUrl(msg), '_blank', 'noopener,noreferrer')
  filterStore.showToast('Opening WhatsApp to join VIP Alerts!')
  vipContact.value = ''
}
</script>
