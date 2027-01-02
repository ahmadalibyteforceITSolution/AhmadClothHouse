<template>
  <div class="about-page min-h-screen bg-white text-[#4B4A4A] pb-20">

    <!-- Clean Unified Storefront Masthead -->
    <header class="bg-[#F7F7F7] border-b border-[#E8E8E8] py-12 sm:py-16">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <nav class="flex items-center justify-center gap-2 text-[11px] text-[#6E6E6E] uppercase tracking-widest mb-5" aria-label="Breadcrumb">
          <router-link to="/" class="hover:text-[#1A1A1A] transition-colors">Home</router-link>
          <span>/</span>
          <span class="text-[#1A1A1A] font-semibold">About Us</span>
        </nav>

        <span class="inline-block px-3.5 py-1 bg-white border border-[#E8E8E8] text-[10px] font-bold uppercase tracking-[0.25em] text-[#1A1A1A] mb-4">
          Ahmad Cloth House · Lahore, Pakistan
        </span>

        <h1 class="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1A1A1A] tracking-tight leading-tight mb-4">
          Authentic Pakistani Unstitched Fabrics, Transparent Pricing
        </h1>

        <p class="text-sm sm:text-base text-[#6E6E6E] max-w-2xl mx-auto leading-relaxed">
          Based at Bagrian Chowk, Lahore, Ahmad Cloth House curates 100% original Pakistani winter unstitched collections from Saya, Maria.B, and Sana Safinaz with verified PKR retail pricing and fast nationwide Cash on Delivery.
        </p>

        <!-- Key Trust Metrics Strip -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto mt-10">
          <div class="bg-white border border-[#E8E8E8] p-5">
            <p class="text-2xl sm:text-3xl font-bold text-[#1A1A1A]">107+</p>
            <p class="text-[11px] font-semibold uppercase tracking-wider text-[#6E6E6E] mt-1">Original Winter Suits</p>
          </div>
          <div class="bg-white border border-[#E8E8E8] p-5">
            <p class="text-2xl sm:text-3xl font-bold text-[#1A1A1A]">100%</p>
            <p class="text-[11px] font-semibold uppercase tracking-wider text-[#6E6E6E] mt-1">Verified Brand Originals</p>
          </div>
          <div class="bg-white border border-[#E8E8E8] p-5">
            <p class="text-2xl sm:text-3xl font-bold text-[#1A1A1A]">2-4 Days</p>
            <p class="text-[11px] font-semibold uppercase tracking-wider text-[#6E6E6E] mt-1">Nationwide COD Delivery</p>
          </div>
          <div class="bg-white border border-[#E8E8E8] p-5">
            <p class="text-2xl sm:text-3xl font-bold text-[#1A1A1A]">7 Days</p>
            <p class="text-[11px] font-semibold uppercase tracking-wider text-[#6E6E6E] mt-1">Hassle-Free Exchange</p>
          </div>
        </div>
      </div>
    </header>

    <!-- Our Story & Heritage Split -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div class="lg:col-span-6 space-y-5">
          <p class="text-[10px] font-bold uppercase tracking-[0.25em] text-[#6E6E6E]">Our Story</p>
          <h2 class="text-2xl sm:text-3xl font-semibold text-[#1A1A1A] leading-snug">
            Rooted in Lahore's Textile Heritage, Built for Modern Online Shopping
          </h2>
          <p class="text-sm sm:text-[15px] text-[#4B4A4A] leading-7">
            <strong>Ahmad Cloth House</strong> (Ahmad Premium Fabrics) was established at <strong>Bagrian Chowk, Near Afzal Electronics (Front), Lahore</strong> with a straightforward mission: to make genuine Pakistani designer unstitched fabrics accessible online with complete honesty. Too many online shoppers face inflated prices, misleading stock photos, or low-grade replicas. We built our store to eliminate that guesswork.
          </p>
          <p class="text-sm sm:text-[15px] text-[#4B4A4A] leading-7">
            Every single suit in our Winter Collection 2026 catalog is photographed accurately with two-angle brand imagery, labeled with its official design code (SKU), and listed with verified original PKR retail pricing alongside seasonal discounts. Whether you are shopping for comfortable daily khaddar wear, embroidered twill linen formals, or luxury winter velvet for family weddings, you receive the exact authentic textile you see on screen.
          </p>
          <div class="flex flex-wrap gap-3 pt-2">
            <router-link
              to="/shop"
              class="px-6 py-3 bg-[#1A1A1A] text-white text-xs font-bold uppercase tracking-[0.15em] hover:bg-black transition-colors no-underline"
            >
              Explore 107+ Suits
            </router-link>
            <a
              href="https://wa.me/923244902607?text=Assalam-o-Alaikum%20Ahmad%20Cloth%20House%2C%20I%20would%20like%20to%20inquire%20about%20your%20Winter%20Collection%202026."
              target="_blank"
              rel="noopener noreferrer"
              class="px-6 py-3 bg-[#25D366] text-white text-xs font-bold uppercase tracking-[0.15em] hover:bg-[#1ebe5d] transition-colors inline-flex items-center gap-2 no-underline"
            >
              <font-awesome-icon :icon="['fab', 'whatsapp']" class="text-sm" />
              <span>WhatsApp +92 324 4902607</span>
            </a>
          </div>
        </div>

        <div class="lg:col-span-6">
          <div class="grid grid-cols-2 gap-4">
            <div class="border border-[#E8E8E8] bg-[#F7F7F7] overflow-hidden aspect-[3/4]">
              <img
                :src="showcaseImages[0]"
                alt="Saya Khaddar Unstitched Winter 2026 at Ahmad Cloth House"
                class="w-full h-full object-cover object-top"
              />
            </div>
            <div class="border border-[#E8E8E8] bg-[#F7F7F7] overflow-hidden aspect-[3/4] mt-6">
              <img
                :src="showcaseImages[1]"
                alt="Maria.B and Sana Safinaz Winter 2026 Suits at Ahmad Cloth House"
                class="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Verified Brand Portfolio -->
    <section class="bg-[#F7F7F7] border-y border-[#E8E8E8] py-14 sm:py-18">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-2xl mb-10">
          <p class="text-[10px] font-bold uppercase tracking-[0.25em] text-[#6E6E6E] mb-2">Official Winter 2026 Lineup</p>
          <h2 class="text-2xl sm:text-3xl font-semibold text-[#1A1A1A]">
            Three Trusted Pakistani Designer Houses Under One Roof
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <article class="bg-white border border-[#E8E8E8] p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <span class="text-[10px] font-bold uppercase tracking-[0.2em] text-[#6E6E6E]">{{ BRAND_COUNTS.Saya }} Authentic Suits · PKR 1,799 to 3,499</span>
              <h3 class="text-lg font-semibold text-[#1A1A1A] mt-2 mb-3">Saya Khaddar Unstitched</h3>
              <p class="text-xs sm:text-sm text-[#4B4A4A] leading-6 mb-5">
                Breathable, soft-finish 2-piece and 3-piece digitally printed winter khaddar suits with matching khaddar dupattas and dyed winter trousers. Ideal for everyday winter comfort across Pakistan with authentic brand selvage stamping.
              </p>
            </div>
            <router-link to="/shop/Saya" class="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] hover:underline no-underline">
              Shop Saya Khaddar →
            </router-link>
          </article>

          <article class="bg-white border border-[#E8E8E8] p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <span class="text-[10px] font-bold uppercase tracking-[0.2em] text-[#6E6E6E]">{{ BRAND_COUNTS['Maria.B'] }} Authentic Suits · PKR 8,490 to 52,999</span>
              <h3 class="text-lg font-semibold text-[#1A1A1A] mt-2 mb-3">Maria.B M.Prints &amp; Velvet</h3>
              <p class="text-xs sm:text-sm text-[#4B4A4A] leading-6 mb-5">
                Signature embroidered twill linen, winter khaddar with organza patches, and opulent micro-velvet formals with woven pashmina shawls. Complete original retail inclusions ready for bespoke winter wedding and formal tailoring.
              </p>
            </div>
            <router-link to="/shop/Maria.B" class="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] hover:underline no-underline">
              Shop Maria.B Winter →
            </router-link>
          </article>

          <article class="bg-white border border-[#E8E8E8] p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <span class="text-[10px] font-bold uppercase tracking-[0.2em] text-[#6E6E6E]">{{ BRAND_COUNTS['Sana Safinaz'] }} Authentic Suits · PKR 3,299 to 18,499</span>
              <h3 class="text-lg font-semibold text-[#1A1A1A] mt-2 mb-3">Sana Safinaz Mahay &amp; Muzlin</h3>
              <p class="text-xs sm:text-sm text-[#4B4A4A] leading-6 mb-5">
                Vibrant Mahay Winter printed linen sets and embroidered Muzlin Winter 3-piece ensembles paired with warm wool-blend and pashmina shawls. Celebrated for crisp print detail, lasting colorfastness, and effortless drape.
              </p>
            </div>
            <router-link to="/shop/Sana%20Safinaz" class="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] hover:underline no-underline">
              Shop Sana Safinaz →
            </router-link>
          </article>
        </div>
      </div>
    </section>

    <!-- 4-Step Quality & Authenticity Promise -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <div class="max-w-2xl mb-10">
        <p class="text-[10px] font-bold uppercase tracking-[0.25em] text-[#6E6E6E] mb-2">Why Customers Choose Us</p>
        <h2 class="text-2xl sm:text-3xl font-semibold text-[#1A1A1A]">
          Our 4-Point Quality &amp; Service Standard
        </h2>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div class="border border-[#E8E8E8] bg-white p-6">
          <span class="text-xs font-bold text-[#6E6E6E] block mb-3">01</span>
          <h3 class="text-sm font-semibold text-[#1A1A1A] uppercase tracking-wider mb-2">Verified SKU Codes</h3>
          <p class="text-xs text-[#6E6E6E] leading-6">
            Every product lists its official manufacturer SKU and original selvage mark so you can confirm authenticity immediately upon delivery.
          </p>
        </div>

        <div class="border border-[#E8E8E8] bg-white p-6">
          <span class="text-xs font-bold text-[#6E6E6E] block mb-3">02</span>
          <h3 class="text-sm font-semibold text-[#1A1A1A] uppercase tracking-wider mb-2">Live Fabric Videos</h3>
          <p class="text-xs text-[#6E6E6E] leading-6">
            Want to inspect weave weight, embroidery thread, or shawl texture before ordering? Request a daylight video on WhatsApp +92 324 4902607.
          </p>
        </div>

        <div class="border border-[#E8E8E8] bg-white p-6">
          <span class="text-xs font-bold text-[#6E6E6E] block mb-3">03</span>
          <h3 class="text-sm font-semibold text-[#1A1A1A] uppercase tracking-wider mb-2">Nationwide COD &amp; Global</h3>
          <p class="text-xs text-[#6E6E6E] leading-6">
            Fast 2-4 working day Cash on Delivery across Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, Multan &amp; Peshawar, plus worldwide DHL/FedEx shipping.
          </p>
        </div>

        <div class="border border-[#E8E8E8] bg-white p-6">
          <span class="text-xs font-bold text-[#6E6E6E] block mb-3">04</span>
          <h3 class="text-sm font-semibold text-[#1A1A1A] uppercase tracking-wider mb-2">Pre-Dispatch Inspection</h3>
          <p class="text-xs text-[#6E6E6E] leading-6">
            Every unstitched 2-piece and 3-piece suit is checked for complete shirt, trouser, dupatta, and embroidery patches before protective packing.
          </p>
        </div>
      </div>
    </section>

    <!-- Lahore Flagship Showroom & Direct Support -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 border border-[#E8E8E8] bg-[#F7F7F7] p-6 sm:p-10">
        <div class="space-y-4">
          <p class="text-[10px] font-bold uppercase tracking-[0.25em] text-[#6E6E6E]">Visit Our Flagship Boutique</p>
          <h2 class="text-2xl font-semibold text-[#1A1A1A]">Bagrian Chowk, Lahore Showroom</h2>
          <p class="text-sm text-[#4B4A4A] leading-7">
            Prefer shopping in person or booking wholesale winter sets? Visit Ahmad Cloth House at <strong>Bagrian Chowk, Near Afzal Electronics (Front), Lahore, Punjab 54000, Pakistan</strong>.
          </p>
          <div class="text-xs text-[#6E6E6E] space-y-1.5 pt-1">
            <p><strong class="text-[#1A1A1A]">Hours:</strong> Monday to Saturday, 11:00 AM to 9:30 PM PKT (Sunday by appointment)</p>
            <p><strong class="text-[#1A1A1A]">Phone &amp; WhatsApp:</strong> +92 324 4902607 (0324-4902607)</p>
            <p><strong class="text-[#1A1A1A]">Payments:</strong> Cash on Delivery, Bank Transfer, JazzCash, EasyPaisa</p>
          </div>
          <div class="flex flex-wrap gap-3 pt-2">
            <router-link
              to="/contact"
              class="px-5 py-2.5 bg-[#1A1A1A] text-white text-xs font-bold uppercase tracking-wider hover:bg-black transition-colors no-underline"
            >
              Contact &amp; Directions
            </router-link>
            <a
              href="https://www.google.com/maps/place/Bagrian+Lahore,+Pakistan/@31.4239636,74.2874076,16z/data=!3m1!4b1!4m9!1m2!2m1!1sAhmad+Clothes+Bagrian+Chowk+Near+Afzal+Electronics+Lahore!3m5!1s0x3919012778655ebf:0x124fbfb4935dddf4!8m2!3d31.4263668!4d74.2971543!16s%2Fg%2F11c6_6shnr"
              target="_blank"
              rel="noopener noreferrer"
              class="px-5 py-2.5 border border-[#1A1A1A] bg-white text-[#1A1A1A] text-xs font-bold uppercase tracking-wider hover:bg-[#1A1A1A] hover:text-white transition-colors no-underline"
            >
              Open Google Maps →
            </a>
          </div>
        </div>

        <div class="bg-white border border-[#E8E8E8] p-6 sm:p-8 flex flex-col justify-between space-y-5">
          <div>
            <p class="text-[10px] font-bold uppercase tracking-[0.25em] text-[#6E6E6E] mb-2">Shop By Brand &amp; Category</p>
            <h3 class="text-lg font-semibold text-[#1A1A1A] mb-3">Quick Links to Our Store</h3>
            <p class="text-xs text-[#6E6E6E] leading-6 mb-5">
              Jump directly to any active Winter Collection 2026 category or read our Pakistani fabric care and styling guides.
            </p>
            <div class="flex flex-wrap gap-2">
              <router-link to="/shop" class="px-3.5 py-2 border border-[#E8E8E8] hover:border-[#1A1A1A] text-xs font-semibold uppercase tracking-wider text-[#1A1A1A] no-underline">All 107+ Suits</router-link>
              <router-link to="/shop/Saya" class="px-3.5 py-2 border border-[#E8E8E8] hover:border-[#1A1A1A] text-xs font-semibold uppercase tracking-wider text-[#1A1A1A] no-underline">Saya Khaddar</router-link>
              <router-link to="/shop/Maria.B" class="px-3.5 py-2 border border-[#E8E8E8] hover:border-[#1A1A1A] text-xs font-semibold uppercase tracking-wider text-[#1A1A1A] no-underline">Maria.B Winter</router-link>
              <router-link to="/shop/Sana%20Safinaz" class="px-3.5 py-2 border border-[#E8E8E8] hover:border-[#1A1A1A] text-xs font-semibold uppercase tracking-wider text-[#1A1A1A] no-underline">Sana Safinaz</router-link>
              <router-link to="/shop/Khaddar" class="px-3.5 py-2 border border-[#E8E8E8] hover:border-[#1A1A1A] text-xs font-semibold uppercase tracking-wider text-[#1A1A1A] no-underline">3P Khaddar</router-link>
              <router-link to="/shop/Velvet" class="px-3.5 py-2 border border-[#E8E8E8] hover:border-[#1A1A1A] text-xs font-semibold uppercase tracking-wider text-[#1A1A1A] no-underline">Winter Velvet</router-link>
              <router-link to="/shop/Sale" class="px-3.5 py-2 border border-[#B01C2E] text-[#B01C2E] hover:bg-[#B01C2E] hover:text-white text-xs font-semibold uppercase tracking-wider no-underline">Winter Sale</router-link>
              <router-link to="/blog" class="px-3.5 py-2 border border-[#E8E8E8] hover:border-[#1A1A1A] text-xs font-semibold uppercase tracking-wider text-[#1A1A1A] no-underline">Style Journal</router-link>
            </div>
          </div>
          <p class="text-[11px] text-[#6E6E6E] pt-3 border-t border-[#E8E8E8]">
            Need wholesale volume pricing on 10+ suits? Contact <a href="mailto:ahmadalihafeez26@gmail.com" class="text-[#1A1A1A] font-semibold underline">ahmadalihafeez26@gmail.com</a>.
          </p>
        </div>
      </div>
    </section>

  </div>
</template>

<script setup>
import { WINTER_PRODUCTS, BRAND_COUNTS } from '../constants/winterCatalog'

const showcaseImages = [
  WINTER_PRODUCTS.find(p => p.brand === 'Saya')?.image || 'https://ahmad-cloths.vercel.app/og-image.png',
  WINTER_PRODUCTS.find(p => p.brand === 'Maria.B')?.image || 'https://ahmad-cloths.vercel.app/og-image.png'
]
</script>
