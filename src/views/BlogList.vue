<template>
  <div class="blog-list-page min-h-screen bg-white text-[#4B4A4A]">
    <!-- Clean Unified Storefront Masthead -->
    <header class="bg-[#F7F7F7] border-b border-[#E8E8E8]">
      <div class="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-16 text-center">
        <nav class="flex items-center justify-center gap-2 text-[11px] text-[#6E6E6E] uppercase tracking-widest mb-4" aria-label="Breadcrumb">
          <router-link to="/" class="hover:text-[#1A1A1A] transition-colors">Home</router-link>
          <span>/</span>
          <span class="text-[#1A1A1A] font-semibold">Fashion Style Journal</span>
        </nav>

        <span class="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6E6E6E] block mb-2">Ahmad Cloth House · Lahore</span>
        <h1 class="text-2xl sm:text-4xl font-semibold uppercase tracking-[0.08em] text-[#1A1A1A] mb-3">
          Fashion Style Journal
        </h1>
        <p class="text-[#6E6E6E] text-sm max-w-2xl mx-auto leading-relaxed">
          Guides on Pakistani winter unstitched fabrics, Saya Khaddar, Maria.B Twill Linen &amp; Velvet, Sana Safinaz Mahay &amp; Muzlin care, and seasonal collections.
        </p>

        <!-- Clean Category Filter Pills -->
        <div class="flex items-center justify-center flex-wrap gap-2 mt-7">
          <button
            v-for="cat in categories.slice(0, 10)"
            :key="cat"
            type="button"
            @click="selectedCategory = cat; displayLimit = 16"
            :class="selectedCategory === cat
              ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
              : 'bg-white text-[#1A1A1A] border-[#E8E8E8] hover:border-[#1A1A1A]'"
            class="px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] border transition-colors cursor-pointer"
          >
            {{ cat }}
          </button>
        </div>
      </div>
    </header>

    <main class="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 py-12">

      <!-- ══════════ HERO FEATURED POST (Crawlable router-link) ══════════ -->
      <section v-if="filteredBlogs.length > 0" class="mb-14">
        <router-link
          :to="`/blog/${filteredBlogs[0].slug}`"
          class="group grid grid-cols-1 lg:grid-cols-2 border border-[#E8E8E8] bg-white hover:border-[#1A1A1A] transition-colors no-underline"
        >
          <!-- Image Side -->
          <div class="relative aspect-[4/3] lg:aspect-auto lg:min-h-[420px] overflow-hidden bg-[#F7F7F7]">
            <img
              :src="filteredBlogs[0].image || DEFAULT_FALLBACK_IMAGE"
              :alt="filteredBlogs[0].title"
              class="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
              @error="(e) => e.target.src = DEFAULT_FALLBACK_IMAGE"
            />
            <span class="absolute top-4 left-4 bg-[#1A1A1A] text-white text-[10px] font-semibold uppercase tracking-[0.15em] px-3 py-1">
              {{ filteredBlogs[0].category }}
            </span>
          </div>

          <!-- Content Side -->
          <div class="flex flex-col justify-center p-8 sm:p-12 bg-white lg:border-l border-[#E8E8E8]">
            <div class="flex items-center gap-3 mb-4 text-[11px] text-[#6E6E6E] uppercase tracking-wider font-medium">
              <span>{{ filteredBlogs[0].date }}</span>
              <span>·</span>
              <span class="text-[#1A1A1A] font-semibold">{{ filteredBlogs[0].author || 'Ahmad Cloth House' }}</span>
            </div>

            <h2 class="text-2xl sm:text-3xl font-semibold text-[#1A1A1A] leading-snug mb-4 group-hover:underline">
              {{ filteredBlogs[0].title }}
            </h2>

            <p class="text-[#6E6E6E] text-sm leading-relaxed mb-6 line-clamp-3">
              {{ filteredBlogs[0].summary }}
            </p>

            <div class="flex items-center justify-between pt-5 border-t border-[#E8E8E8]">
              <span class="inline-flex items-center gap-2 text-xs font-bold text-[#1A1A1A] uppercase tracking-[0.15em]">
                <span>Read Full Article</span>
                <span class="group-hover:translate-x-1 transition-transform">→</span>
              </span>
              <span class="text-[11px] text-[#6E6E6E] font-medium">5 min read</span>
            </div>
          </div>
        </router-link>
      </section>

      <!-- ══════════ SECTION LABEL ══════════ -->
      <div class="flex items-center justify-between gap-4 mb-8 pb-3 border-b border-[#E8E8E8]">
        <h2 class="text-sm font-bold uppercase tracking-[0.18em] text-[#1A1A1A]">Latest Articles</h2>
        <span class="text-xs text-[#6E6E6E] font-medium">Showing {{ filteredBlogs.length }} of {{ totalFiltered }} Stories</span>
      </div>

      <!-- ══════════ MAIN GRID (100% Crawlable router-link cards) ══════════ -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        <article
          v-for="post in filteredBlogs.slice(1)"
          :key="post.id || post.slug"
          class="group flex flex-col bg-white border border-[#E8E8E8] hover:border-[#1A1A1A] transition-colors"
        >
          <router-link :to="`/blog/${post.slug}`" class="flex flex-col flex-1 no-underline text-inherit">
            <!-- Image -->
            <div class="relative aspect-[4/3] overflow-hidden bg-[#F7F7F7]">
              <img
                :src="post.image || DEFAULT_FALLBACK_IMAGE"
                :alt="post.title"
                class="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
                @error="(e) => e.target.src = DEFAULT_FALLBACK_IMAGE"
              />
              <span class="absolute top-3 left-3 bg-[#1A1A1A]/90 text-white text-[9px] font-semibold uppercase tracking-wider px-2.5 py-1">
                {{ post.category }}
              </span>
            </div>

            <!-- Content -->
            <div class="flex-1 flex flex-col p-5">
              <div class="flex items-center gap-2 text-[10px] text-[#6E6E6E] uppercase tracking-wider font-medium mb-2.5">
                <span>{{ post.date }}</span>
                <span>·</span>
                <span class="text-[#1A1A1A] truncate">{{ post.author }}</span>
              </div>

              <h3 class="text-sm font-semibold text-[#1A1A1A] leading-snug mb-2.5 line-clamp-2 group-hover:underline">
                {{ post.title }}
              </h3>

              <p class="text-[#6E6E6E] text-xs leading-relaxed line-clamp-2 mb-4 flex-1">
                {{ post.summary }}
              </p>

              <div class="flex items-center justify-between pt-3 border-t border-[#E8E8E8] mt-auto">
                <span class="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#1A1A1A] uppercase tracking-wider">
                  Read Article <span>→</span>
                </span>
                <span class="text-[10px] text-[#6E6E6E]">{{ post.category }}</span>
              </div>
            </div>
          </router-link>
        </article>
      </div>

      <!-- Load More -->
      <div v-if="displayLimit < totalFiltered" class="mt-12 flex flex-col items-center gap-3">
        <button
          type="button"
          @click="displayLimit += 16"
          class="px-10 py-3.5 bg-[#1A1A1A] text-white text-xs font-bold uppercase tracking-[0.18em] hover:bg-black transition-colors cursor-pointer"
        >
          Load More Stories
        </button>
        <span class="text-[11px] text-[#6E6E6E]">{{ totalFiltered - displayLimit }} more stories available</span>
      </div>

      <!-- ══════════ ECOMMERCE COLLECTION INTERLINKS ══════════ -->
      <section class="mt-16 pt-10 border-t border-[#E8E8E8]">
        <div class="bg-[#F7F7F7] border border-[#E8E8E8] p-8 sm:p-10 text-center">
          <p class="text-[10px] font-bold uppercase tracking-[0.25em] text-[#6E6E6E] mb-2">Ahmad Cloth House · Winter 2026</p>
          <h2 class="text-xl sm:text-2xl font-semibold text-[#1A1A1A] uppercase tracking-wider mb-3">
            Shop Authentic Unstitched Winter Suits
          </h2>
          <p class="text-xs sm:text-sm text-[#6E6E6E] max-w-2xl mx-auto mb-6 leading-relaxed">
            Explore 107+ original Saya Khaddar, Maria.B M.Prints &amp; Velvet, and Sana Safinaz Mahay &amp; Muzlin Winter 2026 suits with verified PKR prices and nationwide Cash on Delivery.
          </p>
          <div class="flex flex-wrap items-center justify-center gap-2.5">
            <router-link to="/shop" class="px-5 py-2.5 bg-[#1A1A1A] text-white text-xs font-semibold uppercase tracking-wider hover:bg-black transition-colors">All 107+ Suits</router-link>
            <router-link to="/shop/Saya" class="px-4 py-2.5 border border-[#E8E8E8] bg-white hover:border-[#1A1A1A] text-xs font-semibold uppercase tracking-wider text-[#1A1A1A] transition-colors">Saya Khaddar</router-link>
            <router-link to="/shop/Maria.B" class="px-4 py-2.5 border border-[#E8E8E8] bg-white hover:border-[#1A1A1A] text-xs font-semibold uppercase tracking-wider text-[#1A1A1A] transition-colors">Maria.B Winter</router-link>
            <router-link to="/shop/Sana%20Safinaz" class="px-4 py-2.5 border border-[#E8E8E8] bg-white hover:border-[#1A1A1A] text-xs font-semibold uppercase tracking-wider text-[#1A1A1A] transition-colors">Sana Safinaz</router-link>
            <router-link to="/shop/Khaddar" class="px-4 py-2.5 border border-[#E8E8E8] bg-white hover:border-[#1A1A1A] text-xs font-semibold uppercase tracking-wider text-[#1A1A1A] transition-colors">3P Khaddar</router-link>
            <router-link to="/shop/Velvet" class="px-4 py-2.5 border border-[#E8E8E8] bg-white hover:border-[#1A1A1A] text-xs font-semibold uppercase tracking-wider text-[#1A1A1A] transition-colors">Winter Velvet</router-link>
            <router-link to="/shop/Sale" class="px-4 py-2.5 border border-[#B01C2E] bg-white hover:bg-[#B01C2E] hover:text-white text-xs font-semibold uppercase tracking-wider text-[#B01C2E] transition-colors">Winter Sale</router-link>
            <router-link to="/contact" class="px-4 py-2.5 border border-[#E8E8E8] bg-white hover:border-[#1A1A1A] text-xs font-semibold uppercase tracking-wider text-[#1A1A1A] transition-colors">WhatsApp &amp; COD</router-link>
          </div>
        </div>
      </section>

    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { blogs as staticBlogs } from '../data/blogs'
import { useProductsStore } from '../stores/products'

const productStore = useProductsStore()
const selectedCategory = ref('All')
const displayLimit = ref(16)

const DEFAULT_FALLBACK_IMAGE = 'https://ahmad-cloths.vercel.app/og-image.png'

onMounted(() => {
  productStore.fetchProducts()
})

const categories = computed(() => {
  return ['All', ...new Set(staticBlogs.map(b => b.category).filter(Boolean))]
})

const blogs = computed(() => {
  return staticBlogs.map((blog, index) => {
    const relatedProduct = productStore.products.find(p =>
      p.category?.toLowerCase() === blog.category?.toLowerCase() ||
      p.parentCategory?.toLowerCase() === blog.category?.toLowerCase()
    )
    const fallbackProduct = productStore.products.length
      ? productStore.products[index % productStore.products.length]
      : null
    return {
      ...blog,
      image: relatedProduct?.image || fallbackProduct?.image || blog.image || DEFAULT_FALLBACK_IMAGE
    }
  })
})

const filteredBlogs = computed(() => {
  let result = blogs.value
  if (selectedCategory.value !== 'All') {
    result = blogs.value.filter(b => b.category === selectedCategory.value)
  }
  return result.slice(0, displayLimit.value)
})

const totalFiltered = computed(() => {
  if (selectedCategory.value === 'All') return blogs.value.length
  return blogs.value.filter(b => b.category === selectedCategory.value).length
})
</script>
