<template>
  <div class="min-h-screen bg-white text-[#4B4A4A]">
    <Header v-if="showHeaderFooter" />
    <CartDrawer />

    <router-view />

    <Footer v-if="showHeaderFooter" />
    <BottomNav v-if="showHeaderFooter" />
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import Header from './components/Home/Header.vue'
import Footer from './components/Footer.vue'
import BottomNav from './components/BottomNav.vue'
import CartDrawer from './components/CartDrawer.vue'

const route = useRoute()

const showHeaderFooter = computed(() => {
  const hiddenRoutes = ['login', 'signup', 'forgot-password', 'reset-password', 'admin-dashboard', 'invoice']
  return !hiddenRoutes.includes(route.name)
})

onMounted(() => {
  document.documentElement.classList.remove('dark')
})
</script>
