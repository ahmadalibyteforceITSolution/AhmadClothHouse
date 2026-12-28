<template>
  <SayaStorefront :initial-category="category" />
</template>

<script setup>
import SayaStorefront from '../components/SayaStorefront.vue'

defineProps({
  category: { type: String, default: '' }
})
</script>
