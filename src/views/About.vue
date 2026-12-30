<template>
  <div class="about-page min-h-screen bg-white transition-colors duration-300 font-sans text-stone-800 dark:text-stone-200 pb-28">

    <!-- ══════════ MASTHEAD ══════════ -->
    <header class="pt-10 sm:pt-14 pb-12 px-6 sm:px-10 lg:px-14 border-b border-stone-200/70 dark:border-white/10 text-center max-w-4xl mx-auto">
      <!-- Breadcrumb -->
      <nav class="flex items-center justify-center gap-2 text-[11px] text-stone-400 uppercase tracking-widest mb-6">
        <router-link to="/" class="hover:text-black dark:hover:text-white transition-colors">Home</router-link>
        <span>&rsaquo;</span>
        <span class="text-[#1A1A1A] font-semibold tracking-wider">The House Heritage</span>
      </nav>

      <!-- Badge -->
      <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F7F7F7] border border-[#E8E8E8] mb-4">
        <span class="w-1.5 h-1.5 rounded-full bg-[#1A1A1A] animate-pulse"></span>
        <span class="text-[9px] uppercase font-bold tracking-[0.35em] text-[#1A1A1A]">Lahore Atelier Heritage</span>
      </div>

      <!-- Main Headline -->
      <h1 class="text-3xl sm:text-5xl lg:text-6xl font-sans font-normal tracking-tight text-stone-900 dark:text-white mb-4">
        The Art of Pakistani Couture
      </h1>

      <p class="text-xs sm:text-sm md:text-base text-stone-500 dark:text-stone-400 font-light max-w-2xl mx-auto leading-relaxed">
        Reviving ancestral Mughal weaving, delicate resham embroideries, and master tailoring to craft enduring wardrobe treasures for modern royalty across the globe.
      </p>
    </header>

    <!-- ══════════ HERO SPLIT STORY ══════════ -->
    <section class="max-w-7xl mx-auto py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        <!-- Left Text Narrative -->
        <div class="lg:col-span-6 space-y-6">
          <span class="text-[9.5px] font-bold uppercase tracking-[0.35em] text-[#6E6E6E] block">Our Genesis</span>
          
          <h2 class="text-2xl sm:text-4xl font-sans font-normal text-stone-900 dark:text-white leading-tight">
            Rooted in Lahore, Cherished Across Continents
          </h2>
          
          <p class="text-sm sm:text-base text-stone-600 dark:text-stone-300 font-light leading-relaxed">
            Headquartered at the historic fashion crossroads of Bagrian Chowk, Lahore, <strong>Ahmad Clothes House</strong> was founded with an unyielding devotion to artisanal textile excellence. We curate the highest thread-count Swiss lawns, luminous pure silk chiffons, and intricate hand-embellished velvets.
          </p>
          
          <p class="text-sm sm:text-base text-stone-600 dark:text-stone-300 font-light leading-relaxed">
            Every motif in our unstitched and pret collections represents hundreds of hours of delicate handwork by master needleworkers, celebrating Pakistan's rich textile legacy with a modern editorial sensibility.
          </p>

          <!-- Metrics / Numbers -->
          <div class="grid grid-cols-3 gap-6 pt-8 border-t border-stone-200 dark:border-white/10">
            <div>
              <h4 class="text-2xl sm:text-3xl font-sans font-bold text-stone-900 dark:text-white text-[#1A1A1A]">5,000+</h4>
              <p class="text-[9.5px] text-stone-500 dark:text-stone-400 font-semibold uppercase tracking-wider mt-1">Curated Silhouettes</p>
            </div>
            <div>
              <h4 class="text-2xl sm:text-3xl font-sans font-bold text-stone-900 dark:text-white text-[#1A1A1A]">30+</h4>
              <p class="text-[9.5px] text-stone-500 dark:text-stone-400 font-semibold uppercase tracking-wider mt-1">Countries Served</p>
            </div>
            <div>
              <h4 class="text-2xl sm:text-3xl font-sans font-bold text-stone-900 dark:text-white text-[#1A1A1A]">100%</h4>
              <p class="text-[9.5px] text-stone-500 dark:text-stone-400 font-semibold uppercase tracking-wider mt-1">Authentic Craft</p>
            </div>
          </div>
        </div>

        <!-- Right Photo Showcase -->
        <div class="lg:col-span-6 relative">
          <div class="aspect-[4/5] rounded-none overflow-hidden border border-stone-200/80 dark:border-white/10 shadow-2xl bg-stone-100 dark:bg-stone-900">
            <img 
              :src="Hero2 || DEFAULT_IMAGE" 
              alt="Artisanal Handcrafting at Ahmad Clothes House Atelier"
              class="w-full h-full object-cover"
              @error="(e) => e.target.src = DEFAULT_IMAGE"
            />
          </div>
          <div class="absolute -bottom-6 -left-4 sm:left-6 bg-stone-950/90 backdrop-blur-md p-4 sm:p-5 rounded-xl border border-[#E8E8E8] text-white shadow-xl max-w-xs">
            <div class="flex items-center gap-2 text-[#1A1A1A] text-[9px] font-bold uppercase tracking-widest mb-1">
              <span>◆</span>
              <span>Master Atelier</span>
            </div>
            <p class="text-xs text-stone-300 font-light">
              Crafted in limited seasonal editions using heirloom hand-loom techniques.
            </p>
          </div>
        </div>

      </div>
    </section>

    <!-- ══════════ THREE PILLARS OF EXCELLENCE ══════════ -->
    <section class="bg-[#F7F7F7] py-20 px-4 sm:px-6 lg:px-8 border-y border-stone-200/80 dark:border-white/10">
      <div class="max-w-7xl mx-auto">
        <div class="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span class="text-[9.5px] uppercase font-bold tracking-[0.35em] text-[#6E6E6E]">Our Guiding Values</span>
          <h2 class="text-2xl sm:text-4xl font-sans font-normal text-stone-900 dark:text-white">
            The Pillars of Ahmad Clothes House
          </h2>
          <p class="text-xs sm:text-sm text-stone-500 dark:text-stone-400">
            Every garment that leaves our atelier carries an unyielding commitment to heritage, authenticity, and precision.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <!-- Pillar 1 -->
          <div class="p-8 bg-white rounded-none border border-stone-200/70 dark:border-white/10 shadow-sm space-y-4 hover:border-[#1A1A1A] transition-all duration-300 group">
            <div class="w-12 h-12 rounded-full bg-[#F7F7F7] text-[#1A1A1A] flex items-center justify-center text-lg group-hover:scale-110 transition-transform">
              <font-awesome-icon :icon="['fas', 'gem']" />
            </div>
            <h3 class="text-lg font-sans font-semibold text-stone-900 dark:text-white">
              Heirloom Quality Weaves
            </h3>
            <p class="text-xs text-stone-600 dark:text-stone-400 leading-relaxed font-light">
              We reject fleeting synthetics in favor of long-staple Egyptian and Swiss cotton lawn, pure silk organza, and natural chiffon that breathe and drape effortlessly.
            </p>
          </div>

          <!-- Pillar 2 -->
          <div class="p-8 bg-white rounded-none border border-stone-200/70 dark:border-white/10 shadow-sm space-y-4 hover:border-[#1A1A1A] transition-all duration-300 group">
            <div class="w-12 h-12 rounded-full bg-[#F7F7F7] text-[#1A1A1A] flex items-center justify-center text-lg group-hover:scale-110 transition-transform">
              <font-awesome-icon :icon="['fas', 'hand-holding-heart']" />
            </div>
            <h3 class="text-lg font-sans font-semibold text-stone-900 dark:text-white">
              Ethical Artisan Guilds
            </h3>
            <p class="text-xs text-stone-600 dark:text-stone-400 leading-relaxed font-light">
              We empower generational needlecrafters across Punjab, ensuring fair living wages, dignified studios, and preserving ancient zardozi and dabka traditions.
            </p>
          </div>

          <!-- Pillar 3 -->
          <div class="p-8 bg-white rounded-none border border-stone-200/70 dark:border-white/10 shadow-sm space-y-4 hover:border-[#1A1A1A] transition-all duration-300 group">
            <div class="w-12 h-12 rounded-full bg-[#F7F7F7] text-[#1A1A1A] flex items-center justify-center text-lg group-hover:scale-110 transition-transform">
              <font-awesome-icon :icon="['fas', 'globe']" />
            </div>
            <h3 class="text-lg font-sans font-semibold text-stone-900 dark:text-white">
              Global Concierge & Express Delivery
            </h3>
            <p class="text-xs text-stone-600 dark:text-stone-400 leading-relaxed font-light">
              Delivering bespoke packages to USA, UK, Canada, UAE, and Europe with insured global express couriers and dedicated customer concierge support.
            </p>
          </div>
        </div>
      </div>
    </section>

        <!-- ══════════ AUTHENTIC BRAND PORTFOLIO & LAHORE SHOWROOM ══════════ -->
    <section class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        <article class="space-y-4">
          <span class="text-[9.5px] uppercase font-bold tracking-[0.35em] text-[#6E6E6E] block">Verified Designer Stockist</span>
          <h2 class="text-2xl sm:text-3xl font-sans font-normal text-stone-900 dark:text-white">
            100% Original Winter Collection 2026 — Saya, Maria.B &amp; Sana Safinaz
          </h2>
          <p class="text-sm text-stone-600 dark:text-stone-300 font-light leading-7">
            At Ahmad Cloth House, every unstitched suit in our active Winter Collection 2026 is sourced directly from verified Pakistani designer houses. Our catalog currently features <strong>107+ authentic winter designs</strong>, including 46 Saya Khaddar 2-piece and 3-piece unstitched suits, 39 Maria.B M.Prints twill linen, winter khaddar, and embroidered velvet ensembles, and 22 Sana Safinaz Mahay and Muzlin winter shawl suits.
          </p>
          <p class="text-sm text-stone-600 dark:text-stone-300 font-light leading-7">
            Unlike generic marketplaces that blur original pricing or substitute replica fabrics, every product at Ahmad Cloth House displays its exact official brand SKU code, verified fabric composition, real two-angle brand photography, and transparent PKR retail pricing — with compare-at sale prices clearly shown.
          </p>
        </article>

        <article class="space-y-4">
          <span class="text-[9.5px] uppercase font-bold tracking-[0.35em] text-[#6E6E6E] block">Bagrian Chowk, Lahore &amp; Nationwide COD</span>
          <h2 class="text-2xl sm:text-3xl font-sans font-normal text-stone-900 dark:text-white">
            Fast Cash on Delivery Across Pakistan &amp; Worldwide Dispatch
          </h2>
          <p class="text-sm text-stone-600 dark:text-stone-300 font-light leading-7">
            Visit our physical boutique at <strong>Bagrian Chowk, Near Afzal Electronics (Front), Lahore</strong>, or order from anywhere in Pakistan with fast 2–4 working day Cash on Delivery across Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, Multan, Gujranwala, and Peshawar. We also accept Bank Transfer, JazzCash, and EasyPaisa for seamless checkout.
          </p>
          <p class="text-sm text-stone-600 dark:text-stone-300 font-light leading-7">
            For overseas Pakistani clients in the UK, USA, Canada, Australia, and UAE, our concierge desk on WhatsApp (<strong>+92 324 4902607</strong>) provides live fabric videos, seasonal styling advice, bulk family wedding set bookings, and insured international DHL and FedEx delivery.
          </p>
        </article>
      </div>
    </section>

        <!-- ══════════ ECOMMERCE COLLECTION INTERLINKS ══════════ -->
    <section class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-14">
      <div class="border-t border-[#E8E8E8] pt-10">
        <p class="text-[10px] font-bold uppercase tracking-[0.25em] text-[#6E6E6E] mb-4">Shop By Brand &amp; Category</p>
        <div class="flex flex-wrap gap-2.5">
          <router-link to="/shop" class="px-4 py-2 border border-[#E8E8E8] bg-white hover:border-[#1A1A1A] text-xs font-semibold uppercase tracking-wider text-[#1A1A1A] transition-colors">All Winter Suits</router-link>
          <router-link to="/shop/Saya" class="px-4 py-2 border border-[#E8E8E8] bg-white hover:border-[#1A1A1A] text-xs font-semibold uppercase tracking-wider text-[#1A1A1A] transition-colors">Saya Khaddar</router-link>
          <router-link to="/shop/Maria.B" class="px-4 py-2 border border-[#E8E8E8] bg-white hover:border-[#1A1A1A] text-xs font-semibold uppercase tracking-wider text-[#1A1A1A] transition-colors">Maria.B Winter</router-link>
          <router-link to="/shop/Sana%20Safinaz" class="px-4 py-2 border border-[#E8E8E8] bg-white hover:border-[#1A1A1A] text-xs font-semibold uppercase tracking-wider text-[#1A1A1A] transition-colors">Sana Safinaz</router-link>
          <router-link to="/shop/Khaddar" class="px-4 py-2 border border-[#E8E8E8] bg-white hover:border-[#1A1A1A] text-xs font-semibold uppercase tracking-wider text-[#1A1A1A] transition-colors">3 Piece Khaddar</router-link>
          <router-link to="/shop/Velvet" class="px-4 py-2 border border-[#E8E8E8] bg-white hover:border-[#1A1A1A] text-xs font-semibold uppercase tracking-wider text-[#1A1A1A] transition-colors">Winter Velvet</router-link>
          <router-link to="/shop/Sale" class="px-4 py-2 border border-[#B01C2E] bg-white hover:bg-[#B01C2E] hover:text-white text-xs font-semibold uppercase tracking-wider text-[#B01C2E] transition-colors">Winter Sale</router-link>
          <router-link to="/blog" class="px-4 py-2 border border-[#E8E8E8] bg-white hover:border-[#1A1A1A] text-xs font-semibold uppercase tracking-wider text-[#1A1A1A] transition-colors">Style Journal</router-link>
          <router-link to="/contact" class="px-4 py-2 border border-[#E8E8E8] bg-white hover:border-[#1A1A1A] text-xs font-semibold uppercase tracking-wider text-[#1A1A1A] transition-colors">Contact &amp; COD</router-link>
        </div>
      </div>
    </section>

    <!-- ══════════ CTA EDITORIAL BANNER ══════════ -->
    <section class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 sm:mt-24 text-center">
      <div class="p-10 sm:p-14 rounded-none bg-[#141414] text-white border border-[#E8E8E8] shadow-2xl relative overflow-hidden">
        <div class="relative z-10 max-w-2xl mx-auto space-y-6">
          <span class="text-[9.5px] uppercase font-bold tracking-[0.35em] text-[#1A1A1A] block">Discover The Collection</span>
          
          <h2 class="text-2xl sm:text-4xl font-sans font-light text-white leading-tight">
            Embrace the Radiance of Haute Couture
          </h2>
          
          <p class="text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
            Experience our latest seasonal unstitched lawn, festive velvet edits, and bespoke bridal ensembles.
          </p>
          
          <div class="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <router-link 
              to="/shop" 
              class="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-black text-xs font-bold uppercase tracking-[0.25em] rounded-full hover:brightness-110 transition-all shadow-md hover:scale-105 cursor-pointer"
            >
              Explore Boutique Shop
            </router-link>
            
            <router-link 
              to="/contact" 
              class="w-full sm:w-auto px-8 py-3.5 border border-white/20 text-white hover:border-[#D4AF37] hover:text-[#1A1A1A] text-xs font-bold uppercase tracking-[0.25em] rounded-full transition-all cursor-pointer"
            >
              Consult With Our Atelier
            </router-link>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>

<script setup>
import Hero1 from "../assets/ai_new/hero_collage_1.jpg"
import Hero2 from "../assets/ai_new/hero_collage_2.jpg"

const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=1200'
</script>
