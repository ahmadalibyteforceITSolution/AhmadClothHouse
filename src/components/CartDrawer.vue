<template>
  <div>
    <div v-if="cart.isDrawerOpen" class="saya-backdrop" @click="cart.closeDrawer()"></div>
    <aside
      class="bag-drawer"
      :class="{ 'is-open': cart.isDrawerOpen }"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div class="bag-header">
        <h2 style="display:inline-flex; align-items:center; gap:8px;">
          <font-awesome-icon icon="fa-solid fa-bag-shopping" />
          <span>Shopping Bag ({{ cart.totalItems }})</span>
        </h2>
        <button
          type="button"
          class="saya-icon-btn"
          aria-label="Close bag"
          @click="cart.closeDrawer()"
        >
          <font-awesome-icon icon="fa-solid fa-xmark" style="font-size:18px;" />
        </button>
      </div>

      <div class="bag-body">
        <p
          v-if="!cart.items.length"
          style="text-align:center; padding:32px 10px; color:var(--muted-color); font-size:13px;"
        >
          Your Shopping Bag is empty. Click <strong>+</strong> on any winter suit to add it.
        </p>

        <div v-for="item in cart.items" :key="item.cartId || item.id" class="bag-item">
          <img :src="item.cartImage || item.image" :alt="item.title || item.name" />
          <div>
            <div style="font-size:10px; font-weight:700; text-transform:uppercase; color:var(--muted-color);">
              {{ item.brand || 'Ahmad Cloth House' }} <span v-if="item.fabric">· {{ item.fabric }}</span>
            </div>
            <div style="font-size:12px; font-weight:600; color:var(--heading-color); margin:2px 0;">
              {{ item.title || item.name }}
            </div>
            <div style="font-size:12.5px; font-weight:700; color:var(--sale-burgundy);">
              {{ formatPKR(item.price) }}
            </div>
            <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
              <div class="qty-controls">
                <button type="button" @click="cart.updateQuantity(item.cartId || item.id, item.quantity - 1)">&minus;</button>
                <span>{{ item.quantity }}</span>
                <button type="button" @click="cart.updateQuantity(item.cartId || item.id, item.quantity + 1)">+</button>
              </div>
              <button
                type="button"
                aria-label="Remove item"
                style="border:none; background:transparent; color:var(--muted-color); font-size:12px; cursor:pointer;"
                @click="cart.removeFromCart(item.cartId || item.id)"
              >
                <font-awesome-icon icon="fa-solid fa-trash-can" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="bag-footer">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
          <span style="font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:0.12em;">Subtotal (COD)</span>
          <strong style="font-size:16px; color:var(--heading-color);">{{ formatPKR(cart.totalPrice) }}</strong>
        </div>

        <form class="saya-form-grid" style="gap:8px;" @submit.prevent="submitCodOrder">
          <input v-model="cod.name" class="saya-input" type="text" required placeholder="Full Name *" />
          <div class="saya-form-grid saya-form-grid--2" style="gap:8px;">
            <input v-model="cod.phone" class="saya-input" type="tel" required placeholder="WhatsApp / Mobile *" />
            <input v-model="cod.city" class="saya-input" type="text" required placeholder="City *" />
          </div>
          <input v-model="cod.addr" class="saya-input" type="text" required placeholder="Complete Delivery Address *" />
          <button type="submit" class="saya-btn-primary saya-btn-green" style="width:100%; gap:8px;">
            <font-awesome-icon :icon="['fab', 'whatsapp']" style="font-size:15px;" />
            <span>Confirm COD Order (+92 324 4902607)</span>
          </button>
        </form>
      </div>
    </aside>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useCartStore } from '../stores/cart'
import { useCatalogFilterStore } from '../stores/catalogFilter'
import { STORE_CONFIG, formatPKR, waUrl } from '../constants/winterCatalog'

const cart = useCartStore()
const filterStore = useCatalogFilterStore()

const cod = reactive({
  name: '',
  phone: '',
  city: '',
  addr: ''
})

function submitCodOrder() {
  if (!cart.items.length) {
    filterStore.showToast('Please add at least one suit to your bag first.')
    return
  }

  const lines = cart.items.map((item, i) => {
    const sub = (item.price || 0) * item.quantity
    const skuTag = item.sku ? ` [${item.sku}]` : ''
    return `${i + 1}. ${item.brand || 'Ahmad Cloth House'} - ${item.title || item.name}${skuTag} x${item.quantity} = ${formatPKR(sub)}`
  })

  const msg = [
    '*NEW COD ORDER - AHMAD CLOTH HOUSE*',
    lines.join('\n'),
    '-----------------------',
    `*Total:* ${formatPKR(cart.totalPrice)}`,
    `*Name:* ${cod.name.trim()}`,
    `*Phone:* ${cod.phone.trim()}`,
    `*City:* ${cod.city.trim()}`,
    `*Address:* ${cod.addr.trim()}`
  ].join('\n')

  window.open(waUrl(msg), '_blank', 'noopener,noreferrer')
  filterStore.showToast(`Sending COD order to WhatsApp ${STORE_CONFIG.displayPhone}`)
}
</script>
