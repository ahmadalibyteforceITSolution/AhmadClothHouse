<template>
  <footer class="saya-footer">
    <div class="saya-container">
      <div class="saya-footer-grid">
        <div>
          <router-link to="/" style="display:inline-flex; align-items:center; gap:10px; margin-bottom:12px; text-decoration:none;">
            <img src="/logo.png" alt="Ahmad Premium Fabrics Logo" style="width:38px; height:38px; object-fit:contain;" />
            <span style="display:flex; flex-direction:column;">
              <strong class="saya-logo-urdu" lang="ur" dir="rtl" style="font-size:18px; line-height:1.45;">احمد پریمیم فیبرکس</strong>
              <span style="font-size:9px; letter-spacing:0.2em; color:var(--muted-color); text-transform:uppercase;">Ahmad Premium Fabrics · Lahore</span>
            </span>
          </router-link>
          <p style="margin:0 0 10px;">
            Original Winter Unstitched Studio featuring authentic Saya Khaddar, Maria.B M.Prints &amp; Velvet, and Sana Safinaz Mahay &amp; Muzlin Winter 2026 suits with verified PKR pricing.
          </p>
          <p style="margin:0 0 6px; color:var(--heading-color); font-weight:600; display:flex; align-items:center; gap:7px;">
            <font-awesome-icon icon="fa-solid fa-phone" style="color:var(--saya-green); font-size:12px;" />
            <a href="tel:+923244902607">+92 324 4902607</a>
          </p>
          <p style="margin:0 0 12px; font-size:12px; display:flex; align-items:flex-start; gap:7px;">
            <font-awesome-icon icon="fa-solid fa-location-dot" style="margin-top:3px; color:var(--heading-color); font-size:12px;" />
            <span>Bagrian Chowk, Near Afzal Electronics, Lahore, Pakistan</span>
          </p>
          <div style="display:flex; align-items:center; gap:10px;">
            <a href="https://wa.me/923244902607" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" style="width:32px; height:32px; border:1px solid var(--border-color); background:#fff; display:grid; place-items:center; color:var(--saya-green);">
              <font-awesome-icon :icon="['fab', 'whatsapp']" />
            </a>
            <a href="https://www.instagram.com/ahmadclothfabrics_aroma/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" style="width:32px; height:32px; border:1px solid var(--border-color); background:#fff; display:grid; place-items:center; color:var(--heading-color);">
              <font-awesome-icon :icon="['fab', 'instagram']" />
            </a>
            <a href="https://www.facebook.com/profile.php?id=61573629329844" target="_blank" rel="noopener noreferrer" aria-label="Facebook" style="width:32px; height:32px; border:1px solid var(--border-color); background:#fff; display:grid; place-items:center; color:var(--heading-color);">
              <font-awesome-icon :icon="['fab', 'facebook-f']" />
            </a>
            <a href="https://www.youtube.com/@AhmadPremiumClothesFabrics" target="_blank" rel="noopener noreferrer" aria-label="YouTube" style="width:32px; height:32px; border:1px solid var(--border-color); background:#fff; display:grid; place-items:center; color:var(--heading-color);">
              <font-awesome-icon :icon="['fab', 'youtube']" />
            </a>
            <a href="https://www.tiktok.com/@theahmadfabrices_aroma" target="_blank" rel="noopener noreferrer" aria-label="TikTok" style="width:32px; height:32px; border:1px solid var(--border-color); background:#fff; display:grid; place-items:center; color:var(--heading-color);">
              <font-awesome-icon :icon="['fab', 'tiktok']" />
            </a>
          </div>
        </div>

        <div>
          <h3>Winter Collections</h3>
          <ul>
            <li><router-link to="/shop">All Winter Collection 2026</router-link></li>
            <li><router-link to="/shop/Saya">Saya Khaddar Unstitched</router-link></li>
            <li><router-link to="/shop/Maria.B">Maria.B Winter 2026</router-link></li>
            <li><router-link to="/shop/Sana%20Safinaz">Sana Safinaz Mahay &amp; Muzlin</router-link></li>
            <li><router-link to="/shop/Khaddar">3 Piece Khaddar Suits</router-link></li>
            <li><router-link to="/shop/Velvet">Winter Velvet Luxury</router-link></li>
            <li><router-link to="/shop/Sale">Winter Sale Upto 30% Off</router-link></li>
            <li><router-link to="/shop/Unstitched">Unstitched Suits Pakistan</router-link></li>
          </ul>
        </div>

        <div>
          <h3>Customer Care</h3>
          <ul>
            <li><router-link to="/blog">Fashion Style Journal</router-link></li>
            <li><router-link to="/about">About Ahmad Cloth House</router-link></li>
            <li><router-link to="/contact">Store Locator &amp; Contact</router-link></li>
            <li><router-link to="/terms">Exchange &amp; Returns</router-link></li>
            <li><router-link to="/privacy">Privacy Policy</router-link></li>
            <li><router-link to="/cookies">Cookie Policy</router-link></li>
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
          <p style="margin:12px 0 0; font-size:12px;">
            Email: <a href="mailto:ahmadalihafeez26@gmail.com" style="color:var(--heading-color); font-weight:500;">ahmadalihafeez26@gmail.com</a>
          </p>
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
