import { defineStore } from 'pinia'

export const useCatalogFilterStore = defineStore('catalogFilter', {
  state: () => ({
    brand: 'all',
    pill: 'all',
    fabric: 'all',
    maxPrice: 'all',
    onlySale: false,
    search: '',
    sort: 'featured',
    page: 1,
    filterPanelOpen: false,
    mobileMenuOpen: false,
    quickViewProductId: null,
    toastMessage: ''
  }),
  actions: {
    setBrand(brand) {
      this.brand = brand || 'all'
      this.pill = 'all'
      this.page = 1
    },
    applyQuickFilter(type) {
      this.brand = 'all'
      this.pill = 'all'
      this.onlySale = false
      this.fabric = 'all'
      this.page = 1
      if (type === 'Saya' || type === 'Maria.B' || type === 'Sana Safinaz') {
        this.brand = type
      } else if (type && type !== 'all') {
        this.pill = type
      }
      this.mobileMenuOpen = false
    },
    selectPill(pillVal, pillBrand = null) {
      this.brand = pillBrand || 'all'
      this.pill = pillBrand ? 'all' : (pillVal || 'all')
      this.page = 1
    },
    resetAll() {
      this.brand = 'all'
      this.pill = 'all'
      this.fabric = 'all'
      this.maxPrice = 'all'
      this.onlySale = false
      this.search = ''
      this.sort = 'featured'
      this.page = 1
    },
    toggleFilterPanel() {
      this.filterPanelOpen = !this.filterPanelOpen
    },
    openQuickView(productId) {
      this.quickViewProductId = productId
    },
    closeQuickView() {
      this.quickViewProductId = null
    },
    showToast(msg) {
      this.toastMessage = msg
      clearTimeout(this._toastTimer)
      this._toastTimer = setTimeout(() => {
        this.toastMessage = ''
      }, 3000)
    }
  }
})
