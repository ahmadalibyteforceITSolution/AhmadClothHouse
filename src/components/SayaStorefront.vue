<template>
  <main class="saya-shell">
    <!-- Collection Page Header + Pill Sub-Filters + 3-Zone Toolbar + 4-Col Grid -->
    <section id="winter-collection" class="saya-container collection-hero" aria-label="Winter Collection Unstitched Catalog">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <router-link to="/" @click="filterStore.resetAll()">Home</router-link>
        &nbsp;/&nbsp;
        <span>Winter Collection 2026</span>
        &nbsp;/&nbsp;
        <strong>{{ activeHeadingLabel }}</strong>
      </nav>

      <h1 class="collection-title">{{ dynamicPageHeading }}</h1>
      <p class="collection-intro">
        {{ dynamicPageIntro }}
      </p>

      <!-- Horizontal Rounded Pill Strip -->
      <div class="saya-pill-strip" role="tablist" aria-label="Quick collection filters">
        <button
          type="button"
          class="saya-pill"
          :class="{ 'is-active': filterStore.brand === 'all' && filterStore.pill === 'all' }"
          @click="filterStore.selectPill('all')"
        >All Suits</button>
        <button
          type="button"
          class="saya-pill"
          :class="{ 'is-active': filterStore.brand === 'Saya' }"
          @click="filterStore.selectPill('saya', 'Saya')"
        >Saya Khaddar</button>
        <button
          type="button"
          class="saya-pill"
          :class="{ 'is-active': filterStore.brand === 'Maria.B' }"
          @click="filterStore.selectPill('mariab', 'Maria.B')"
        >Maria.B Winter</button>
        <button
          type="button"
          class="saya-pill"
          :class="{ 'is-active': filterStore.brand === 'Sana Safinaz' }"
          @click="filterStore.selectPill('sanasafinaz', 'Sana Safinaz')"
        >Sana Safinaz</button>
        <button
          type="button"
          class="saya-pill"
          :class="{ 'is-active': filterStore.pill === 'khaddar-3p' }"
          @click="filterStore.selectPill('khaddar-3p')"
        >3 Piece Khaddar</button>
        <button
          type="button"
          class="saya-pill"
          :class="{ 'is-active': filterStore.pill === 'pashmina' }"
          @click="filterStore.selectPill('pashmina')"
        >Pashmina Dupatta</button>
        <button
          type="button"
          class="saya-pill"
          :class="{ 'is-active': filterStore.pill === 'twill-linen' }"
          @click="filterStore.selectPill('twill-linen')"
        >Twill &amp; Linen</button>
        <button
          type="button"
          class="saya-pill"
          :class="{ 'is-active': filterStore.pill === 'velvet' }"
          @click="filterStore.selectPill('velvet')"
        >Winter Velvet</button>
        <button
          type="button"
          class="saya-pill saya-pill--sale"
          :class="{ 'is-active': filterStore.pill === 'sale' }"
          @click="filterStore.selectPill('sale')"
        >Winter Sale</button>
      </div>

      <!-- Exact SAYA 3-Zone Toolbar -->
      <div class="saya-toolbar">
        <div class="saya-toolbar-left">
          <button type="button" class="saya-filter-btn" @click="filterStore.toggleFilterPanel()">
            <font-awesome-icon icon="fa-solid fa-bars" style="font-size:12px;" />
            <span>Filter</span>
          </button>
          <label for="sayaSearchInput" class="sr-only">Search by brand, SKU, or fabric</label>
          <div class="saya-search-wrap">
            <font-awesome-icon icon="fa-solid fa-magnifying-glass" style="position:absolute; left:10px; font-size:11px; color:var(--muted-color); pointer-events:none;" />
            <input
              id="sayaSearchInput"
              v-model="filterStore.search"
              type="search"
              class="saya-search-input"
              placeholder="Search brand, fabric..."
              @input="filterStore.page = 1"
            />
          </div>
        </div>

        <div class="saya-total-products">
          <strong>{{ activeHeadingLabel }}</strong>
        </div>

        <div class="saya-toolbar-right">
          <label for="sayaSortSelect" class="sr-only">Sort products</label>
          <select
            id="sayaSortSelect"
            v-model="filterStore.sort"
            class="saya-sort-select"
            @change="filterStore.page = 1"
          >
            <option value="featured">Best Selling</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="discount">Highest Discount</option>
          </select>
        </div>
      </div>

      <!-- Expandable Filter Panel -->
      <div v-if="filterStore.filterPanelOpen" class="saya-filter-panel">
        <div class="saya-filter-field">
          <label for="sayaFabricSelect">Fabric Type</label>
          <select id="sayaFabricSelect" v-model="filterStore.fabric" @change="filterStore.page = 1">
            <option value="all">All Winter Fabrics</option>
            <option value="Khaddar">Khaddar</option>
            <option value="Pashmina">Khaddar &amp; Pashmina</option>
            <option value="Twill Linen">Twill Linen</option>
            <option value="Linen">Winter Linen</option>
            <option value="Dhanak">Winter Dhanak</option>
            <option value="Muzlin">Muzlin</option>
            <option value="Velvet">Velvet</option>
            <option value="Cambric">Cambric</option>
          </select>
        </div>
        <div class="saya-filter-field">
          <label for="sayaMaxPriceSelect">Budget (PKR)</label>
          <select id="sayaMaxPriceSelect" v-model="filterStore.maxPrice" @change="filterStore.page = 1">
            <option value="all">Any Price</option>
            <option value="2500">Under PKR 2,500</option>
            <option value="5000">Under PKR 5,000</option>
            <option value="10000">Under PKR 10,000</option>
            <option value="15000">Under PKR 15,000</option>
            <option value="30000">Under PKR 30,000</option>
          </select>
        </div>
        <div class="saya-filter-field" style="display:flex; align-items:center; gap:8px; padding-bottom:6px;">
          <input
            id="sayaOnlySaleCheck"
            v-model="filterStore.onlySale"
            type="checkbox"
            style="width:auto;"
            @change="filterStore.page = 1"
          />
          <label for="sayaOnlySaleCheck" style="margin:0; cursor:pointer;">Show Winter Sale Items Only</label>
        </div>
      </div>

      <!-- Empty State -->
      <div
        v-if="!pageItems.length"
        style="text-align:center; padding:48px 16px; border:1px solid var(--border-color);"
      >
        <p style="font-size:14px; font-weight:600; color:var(--heading-color); margin-bottom:12px;">
          No matching winter suits found.
        </p>
        <button type="button" class="saya-btn-primary" @click="filterStore.resetAll()">Reset Filters</button>
      </div>

      <!-- 4-Column Sharp 2:3 Product Grid -->
      <div v-else class="saya-grid">
        <article v-for="(p, idx) in pageItems" :key="p.id" class="saya-card">
          <div
            class="saya-card-media"
            :class="{
              'has-dual': p.images.length > 1,
              'show-img-2': cardImageIndex[p.id] === 1
            }"
            @click="openQuickView(p)"
          >
            <img
              class="saya-img-1"
              :src="p.images[0]"
              :alt="`${p.brand} ${p.title} Image 1`"
              :loading="idx < 4 ? 'eager' : 'lazy'"
              decoding="async"
            />
            <img
              v-if="p.images.length > 1"
              class="saya-img-2"
              :src="p.images[1]"
              :alt="`${p.brand} ${p.title} Image 2`"
              loading="lazy"
              decoding="async"
            />

            <div v-if="p.images.length > 1" class="saya-dots" aria-label="Switch product photo">
              <button
                type="button"
                class="saya-dot"
                :class="{ 'is-active': (cardImageIndex[p.id] || 0) === 0 }"
                aria-label="Photo 1"
                @click.stop="setCardPhoto(p.id, 0)"
              ></button>
              <button
                type="button"
                class="saya-dot"
                :class="{ 'is-active': cardImageIndex[p.id] === 1 }"
                aria-label="Photo 2"
                @click.stop="setCardPhoto(p.id, 1)"
              ></button>
            </div>

            <span v-if="p.originalPrice > p.price" class="saya-badge">{{ p.discountPct }}% OFF</span>
            <span v-else class="saya-badge saya-badge--brand">{{ p.brand }}</span>

            <button
              type="button"
              class="saya-one"
              :class="{ 'is-added': addedPulseId === p.id }"
              :aria-label="`Add ${p.sku} to bag`"
              @click.stop="quickAdd(p)"
            >
              <font-awesome-icon :icon="addedPulseId === p.id ? 'fa-solid fa-check' : 'fa-solid fa-plus'" style="font-size:12px;" />
            </button>
          </div>

          <div class="saya-card-info">
            <div class="saya-card-sub">
              <span>{{ p.brand }} · {{ p.collection }}</span>
              <span>{{ p.fabric }}</span>
            </div>
            <h3 class="saya-card-title" :title="p.title">
              <router-link :to="`/product/${p.id}`" style="color:inherit; text-decoration:none;">
                {{ p.title }}
              </router-link>
            </h3>
            <p style="margin:0; font-size:11px; color:var(--muted-color); line-height:1.35; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden;">
              {{ p.description }}
            </p>
            <div class="saya-price-row">
              <span v-if="p.originalPrice > p.price" class="saya-price-group">
                <del class="saya-price-del">{{ formatPKR(p.originalPrice) }}</del>
                <ins class="saya-price-ins">{{ formatPKR(p.price) }}</ins>
              </span>
              <span v-else class="saya-price-group">
                <span class="saya-price-regular">{{ formatPKR(p.originalPrice) }}</span>
              </span>
              <span class="saya-rating" style="display:inline-flex; align-items:center; gap:3px;">
                <font-awesome-icon icon="fa-solid fa-star" style="font-size:10px;" />
                <span>{{ p.rating }}</span>
              </span>
            </div>
            <div class="saya-card-actions">
              <a
                class="saya-btn-wa"
                style="gap:5px;"
                :href="waUrl(productWaMessage(p))"
                target="_blank"
                rel="noopener noreferrer"
              >
                <font-awesome-icon :icon="['fab', 'whatsapp']" style="font-size:12px;" />
                <span>WhatsApp Order</span>
              </a>
              <button type="button" class="saya-btn-view" style="display:inline-flex; align-items:center; gap:4px;" @click="openQuickView(p)">
                <font-awesome-icon icon="fa-solid fa-eye" style="font-size:10px;" />
                <span>{{ p.images.length > 1 ? '2 Photos' : 'Details' }}</span>
              </button>
            </div>
          </div>
        </article>
      </div>

      <!-- Proper Multi-Page Pagination -->
      <div v-if="filteredProducts.length" class="saya-pagination-wrap">
        <div class="saya-pagination-info">
          Page {{ currentPage }} of {{ totalPages }}
        </div>
        <nav class="saya-pagination" aria-label="Product pages">
          <button
            type="button"
            class="page-btn"
            :disabled="currentPage <= 1"
            @click="goToPage(currentPage - 1)"
          >
            <font-awesome-icon icon="fa-solid fa-arrow-left" style="font-size:11px; margin-right:5px;" />
            Prev
          </button>
          <button
            v-for="n in totalPages"
            :key="n"
            type="button"
            class="page-btn"
            :class="{ 'is-active': n === currentPage }"
            :aria-label="`Page ${n}`"
            @click="goToPage(n)"
          >{{ n }}</button>
          <button
            type="button"
            class="page-btn"
            :disabled="currentPage >= totalPages"
            @click="goToPage(currentPage + 1)"
          >
            Next
            <font-awesome-icon icon="fa-solid fa-arrow-right" style="font-size:11px; margin-left:5px;" />
          </button>
        </nav>
      </div>
    </section>

    <!-- Trust & Boutique Guarantees Strip -->
    <section class="saya-section" style="padding:26px 0;" aria-label="Store Guarantees">
      <div class="saya-container" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:18px; text-align:center;">
        <div style="display:flex; flex-direction:column; align-items:center; gap:6px;">
          <font-awesome-icon icon="fa-solid fa-shield-halved" style="font-size:18px; color:var(--heading-color);" />
          <strong style="font-size:11px; text-transform:uppercase; letter-spacing:0.12em; color:var(--heading-color);">100% Original Brands</strong>
          <span style="font-size:12px; color:var(--muted-color);">Verified Saya, Maria.B &amp; Sana Safinaz stock</span>
        </div>
        <div style="display:flex; flex-direction:column; align-items:center; gap:6px;">
          <font-awesome-icon icon="fa-solid fa-truck-fast" style="font-size:18px; color:var(--heading-color);" />
          <strong style="font-size:11px; text-transform:uppercase; letter-spacing:0.12em; color:var(--heading-color);">Nationwide COD</strong>
          <span style="font-size:12px; color:var(--muted-color);">2 to 4 working days across Pakistan</span>
        </div>
        <div style="display:flex; flex-direction:column; align-items:center; gap:6px;">
          <font-awesome-icon icon="fa-solid fa-rotate" style="font-size:18px; color:var(--heading-color);" />
          <strong style="font-size:11px; text-transform:uppercase; letter-spacing:0.12em; color:var(--heading-color);">7-Day Easy Exchange</strong>
          <span style="font-size:12px; color:var(--muted-color);">Hassle-free unstitched suit exchange</span>
        </div>
        <div style="display:flex; flex-direction:column; align-items:center; gap:6px;">
          <font-awesome-icon icon="fa-solid fa-location-dot" style="font-size:18px; color:var(--saya-green);" />
          <strong style="font-size:11px; text-transform:uppercase; letter-spacing:0.12em; color:var(--heading-color);">Lahore Boutique</strong>
          <span style="font-size:12px; color:var(--muted-color);">Bagrian Chowk · +92 324 4902607</span>
        </div>
      </div>
    </section>

    <!-- Original Brand Price Guide (#price-guide & #lead-desk) + Direct WhatsApp Lead Form -->
    <section id="price-guide" class="saya-section saya-section--tinted" aria-label="Original Price Guide and Direct WhatsApp Lead Form">
      <div id="lead-desk" class="saya-container saya-two-col">
        <div>
          <h2 class="saya-section-heading">Original Brand Price Guide, Winter 2026</h2>
          <p class="saya-section-sub">
            Transparent PKR pricing across all {{ BRAND_COUNTS.all }} original winter suits so customers can compare authentic retail prices and order directly via Cash on Delivery.
          </p>

          <div class="saya-table-wrap">
            <table class="saya-table">
              <thead>
                <tr>
                  <th>Brand &amp; Collection</th>
                  <th>Suits Listed</th>
                  <th>Original Price</th>
                  <th>Store Price</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Saya</strong> Khaddar Unstitched (2P &amp; 3P)</td>
                  <td>{{ BRAND_COUNTS.Saya }} Suits</td>
                  <td>PKR 2,199 to 3,499</td>
                  <td style="color:var(--sale-burgundy); font-weight:700;">PKR 1,799 to 2,499</td>
                </tr>
                <tr>
                  <td><strong>Sana Safinaz</strong> Mahay Winter 2026</td>
                  <td>7 Suits</td>
                  <td>PKR 3,299 to 4,999</td>
                  <td><strong>PKR 3,299 to 4,999</strong></td>
                </tr>
                <tr>
                  <td><strong>Sana Safinaz</strong> Muzlin Winter 2026</td>
                  <td>7 Suits</td>
                  <td>PKR 8,499 to 9,999</td>
                  <td style="color:var(--sale-burgundy); font-weight:700;">PKR 6,159 to 7,999</td>
                </tr>
                <tr>
                  <td><strong>Maria.B</strong> M.Prints Twill Linen &amp; Winter Khaddar</td>
                  <td>{{ BRAND_COUNTS['Maria.B'] - 1 }} Suits</td>
                  <td>PKR 9,990 to 12,790</td>
                  <td><strong>PKR 8,490 to 12,290</strong></td>
                </tr>
                <tr>
                  <td><strong>Maria.B &amp; Sana Safinaz</strong> Winter Velvet &amp; Luxury</td>
                  <td>9 Suits</td>
                  <td>PKR 18,499 to 52,999</td>
                  <td><strong>PKR 18,499 to 52,999</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="saya-lead-box">
          <h2 class="saya-section-heading">Direct Order &amp; Wholesale Inquiry</h2>
          <p class="saya-section-sub" style="margin-bottom:16px;">
            Need live fabric videos, bulk khaddar sets, or fast COD booking? Send your inquiry directly to <strong>+92 324 4902607</strong>.
          </p>

          <form class="saya-form-grid" @submit.prevent="submitLead">
            <div class="saya-form-grid saya-form-grid--2">
              <input v-model="lead.name" class="saya-input" type="text" required placeholder="Full Name *" />
              <input v-model="lead.phone" class="saya-input" type="tel" required placeholder="WhatsApp / Mobile *" />
            </div>
            <div class="saya-form-grid saya-form-grid--2">
              <select v-model="lead.brand" class="saya-input">
                <option value="Saya Khaddar Unstitched (PKR 2,499)">Saya Khaddar Unstitched</option>
                <option value="Maria.B Winter Twill Linen / Velvet">Maria.B Winter Collection</option>
                <option value="Sana Safinaz Mahay / Muzlin 2026">Sana Safinaz Winter 2026</option>
                <option value="Wholesale / Bulk Winter Sets">Wholesale / Bulk Sets</option>
              </select>
              <input v-model="lead.city" class="saya-input" type="text" placeholder="City (Lahore, Karachi...)" />
            </div>
            <textarea
              v-model="lead.note"
              class="saya-input"
              rows="3"
              placeholder="Mention design code (SKU), quantity, or stitching query..."
            ></textarea>
            <button type="submit" class="saya-btn-primary saya-btn-green" style="width:100%;">
              Send Lead to +92 324 4902607
            </button>
          </form>
        </div>
      </div>
    </section>

    <!-- SEO Buying Guide & Fabric Craftsmanship Section -->
    <section class="saya-section" aria-label="Pakistani Winter Collection 2026 Buying Guide" style="background:var(--saya-footer-bg); border-top:1px solid var(--border-color); border-bottom:1px solid var(--border-color);">
      <div class="saya-container">
        <h2 class="saya-section-heading">Original Pakistani Winter Unstitched Suits 2026: Complete Buying Guide</h2>
        <p class="saya-section-sub" style="max-width:860px;">
          Ahmad Cloth House (Bagrian Chowk, Lahore) brings together <strong>107+ authentic Winter Collection 2026 unstitched suits</strong> from Pakistan's most trusted designer textile houses, including <strong>Saya Khaddar</strong>, <strong>Maria.B M.Prints &amp; Luxury Velvet</strong>, and <strong>Sana Safinaz Mahay &amp; Muzlin Winter</strong>, with transparent original brand PKR pricing and nationwide Cash on Delivery.
        </p>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:22px; margin-top:22px;">
          <article style="background:#fff; border:1px solid var(--border-color); padding:20px;">
            <h3 style="margin:0 0 8px; font-size:15px; font-weight:700; color:var(--heading-color);">
              <router-link to="/shop/Saya" style="color:inherit; text-decoration:none;">Saya Khaddar Unstitched 2P &amp; 3P Suits →</router-link>
            </h3>
            <p style="margin:0; font-size:13px; line-height:1.7; color:var(--text-color);">
              Our Saya Winter 2026 lineup features <strong>46 original khaddar suits</strong> starting from <strong>PKR 1,799</strong>. Each 3-piece suit includes a 3-meter digitally printed winter khaddar shirt, 2.5-meter matching printed khaddar or jacquard shawl dupatta, and 2.5-meter dyed winter trouser with authentic selvage stamping. Breathable yet warm for daily winter wear across Lahore, Islamabad, Karachi, Rawalpindi, Faisalabad, and Multan.
            </p>
          </article>

          <article style="background:#fff; border:1px solid var(--border-color); padding:20px;">
            <h3 style="margin:0 0 8px; font-size:15px; font-weight:700; color:var(--heading-color);">
              <router-link to="/shop/Maria.B" style="color:inherit; text-decoration:none;">Maria.B M.Prints Twill Linen &amp; Winter Velvet →</router-link>
            </h3>
            <p style="margin:0; font-size:13px; line-height:1.7; color:var(--text-color);">
              Explore <strong>39 verified Maria.B Winter 2026 unstitched designs</strong>, spanning signature M.Prints embroidered twill linen, winter khaddar with organza borders, and festive micro-velvet formals with pashmina and zari shawls. Every Maria.B suit ships with complete embroidered patches, sleeves motifs, and original retail tagging so you can tailor a bespoke winter formal or wedding guest look.
            </p>
          </article>

          <article style="background:#fff; border:1px solid var(--border-color); padding:20px;">
            <h3 style="margin:0 0 8px; font-size:15px; font-weight:700; color:var(--heading-color);">
              <router-link to="/shop/Sana%20Safinaz" style="color:inherit; text-decoration:none;">Sana Safinaz Mahay &amp; Muzlin Winter 2026 →</router-link>
            </h3>
            <p style="margin:0; font-size:13px; line-height:1.7; color:var(--text-color);">
              Shop <strong>22 authentic Sana Safinaz Winter 2026 unstitched suits</strong> from the Mahay Winter printed linen range and the embroidered Muzlin Winter collection with woven wool-blend and pashmina shawls. Designed for effortless draping and vibrant winter colorfastness, every suit is quality-inspected before dispatch with 2 to 4 working day Cash on Delivery across Pakistan and express WhatsApp support on <strong>+92 324 4902607</strong>.
            </p>
          </article>
        </div>
      </div>
    </section>

    <!-- SEO FAQ Section -->
    <section id="faq" class="saya-section" aria-label="Frequently Asked Questions">
      <div class="saya-container">
        <h2 class="saya-section-heading">Frequently Asked Questions</h2>
        <p class="saya-section-sub">
          Everything you need to know about original PKR pricing, Cash on Delivery, and WhatsApp orders.
        </p>

        <div class="saya-faq-list">
          <div v-for="(item, idx) in faqs" :key="idx" class="saya-faq-item">
            <button
              type="button"
              class="saya-faq-q"
              :aria-expanded="String(openFaq === idx)"
              @click="openFaq = openFaq === idx ? -1 : idx"
            >
              <span>{{ item.q }}</span>
              <span>{{ openFaq === idx ? '−' : '+' }}</span>
            </button>
            <div v-if="openFaq === idx" class="saya-faq-a">{{ item.a }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- 2-Image Quick View Modal -->
    <div v-if="qvProduct" class="saya-backdrop" @click="closeQuickView"></div>
    <div v-if="qvProduct" class="qv-modal" role="dialog" aria-modal="true" aria-label="Product Quick View">
      <div class="qv-grid">
        <div class="qv-gallery">
          <img
            class="qv-main-img"
            :src="qvActiveImage"
            :alt="`${qvProduct.brand} ${qvProduct.title}`"
          />
          <div v-if="qvProduct.images.length > 1" class="qv-thumbs">
            <button
              v-for="(imgUrl, idx) in qvProduct.images"
              :key="idx"
              type="button"
              class="qv-thumb"
              :class="{ 'is-active': qvActiveImage === imgUrl }"
              @click="qvActiveImage = imgUrl"
            >
              <img :src="imgUrl" :alt="`Photo ${idx + 1}`" />
            </button>
          </div>
        </div>
        <div class="qv-details">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span style="font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:0.12em; color:var(--muted-color);">
              {{ qvProduct.brand }} · {{ qvProduct.collection }}
            </span>
            <button
              type="button"
              class="saya-icon-btn"
              aria-label="Close"
              @click="closeQuickView"
            >
              <font-awesome-icon icon="fa-solid fa-xmark" style="font-size:18px;" />
            </button>
          </div>
          <h3 style="margin:0; font-size:18px; font-weight:600; color:var(--heading-color); text-transform:uppercase;">
            {{ qvProduct.title }}
          </h3>
          <div style="font-size:12px; color:var(--muted-color);">
            Fabric: <strong>{{ qvProduct.fabric }}</strong> · {{ qvProduct.pieces }}
          </div>
          <div style="padding:12px 14px; background:var(--saya-footer-bg); border:1px solid var(--border-color);">
            <div v-if="qvProduct.originalPrice > qvProduct.price" style="display:flex; align-items:baseline; gap:10px; flex-wrap:wrap;">
              <ins class="saya-price-ins" style="font-size:20px;">{{ formatPKR(qvProduct.price) }}</ins>
              <del class="saya-price-del" style="font-size:14px;">Original: {{ formatPKR(qvProduct.originalPrice) }}</del>
              <span class="saya-badge" style="position:static;">{{ qvProduct.discountPct }}% OFF</span>
            </div>
            <div v-else style="font-size:20px; font-weight:700; color:var(--heading-color);">
              {{ formatPKR(qvProduct.originalPrice) }}
              <span style="font-size:11px; font-weight:500; color:var(--muted-color); text-transform:uppercase;">(Original Brand Price)</span>
            </div>
          </div>
          <p style="font-size:13px; margin:0; line-height:1.55;">{{ qvProduct.description }}</p>
          <ul style="margin:0; padding-left:18px; font-size:12px; color:var(--text-color); display:grid; gap:4px;">
            <li v-for="(d, i) in qvProduct.details" :key="i">{{ d }}</li>
          </ul>
          <div style="display:grid; gap:8px; margin-top:auto;">
            <a
              class="saya-btn-primary saya-btn-green"
              style="gap:8px;"
              :href="waUrl(productWaMessage(qvProduct))"
              target="_blank"
              rel="noopener noreferrer"
            >
              <font-awesome-icon :icon="['fab', 'whatsapp']" style="font-size:15px;" />
              <span>Order Now on WhatsApp ({{ STORE_CONFIG.localPhone }})</span>
            </a>
            <button type="button" class="saya-btn-primary" style="gap:8px;" @click="addFromQuickView(qvProduct)">
              <font-awesome-icon icon="fa-solid fa-bag-shopping" style="font-size:13px;" />
              <span>Add to Shopping Bag</span>
            </button>
            <router-link
              :to="`/product/${qvProduct.id}`"
              class="saya-btn-view"
              style="text-align:center; padding:9px;"
              @click="closeQuickView"
            >Open Full Product Page</router-link>
          </div>
        </div>
      </div>
    </div>

    <!-- Toast -->
    <div v-if="filterStore.toastMessage" class="saya-toast" role="status" aria-live="polite">
      {{ filterStore.toastMessage }}
    </div>
  </main>
</template>

<script setup>
import { ref, reactive, computed, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'
import { useCatalogFilterStore } from '../stores/catalogFilter'
import {
  WINTER_PRODUCTS,
  BRAND_COUNTS,
  STORE_CONFIG,
  formatPKR,
  waUrl,
  productWaMessage
} from '../constants/winterCatalog'

const props = defineProps({
  initialCategory: { type: String, default: '' }
})

const route = useRoute()
const router = useRouter()
const cart = useCartStore()
const filterStore = useCatalogFilterStore()

const cardImageIndex = reactive({})
const addedPulseId = ref(null)
const qvProduct = ref(null)
const qvActiveImage = ref('')
const openFaq = ref(0)

const lead = reactive({
  name: '',
  phone: '',
  brand: 'Saya Khaddar Unstitched (PKR 2,499)',
  city: '',
  note: ''
})

const faqs = [
  {
    q: 'How do I view both product images on a winter suit?',
    a: 'Hover over any suit photo on desktop or tap the dots at the bottom of the product image on mobile to switch between Image 1 and Image 2. You can also click "2 Photos" on any card to inspect both high-resolution photos side-by-side.'
  },
  {
    q: 'Are the original brand prices and winter sale prices verified?',
    a: `Yes. Every one of our ${BRAND_COUNTS.all} original winter suits lists its official design code (SKU), fabric composition, and authentic PKR retail price, with clear compare-at strikethrough pricing on Saya Khaddar, Maria.B, and Sana Safinaz winter sale items.`
  },
  {
    q: 'How fast is Cash on Delivery across Pakistan?',
    a: 'All Cash on Delivery orders confirmed on WhatsApp +92 324 4902607 (0324 4902607) are dispatched within 24 hours and delivered across Pakistan in 2 to 4 working days.'
  }
]

onMounted(() => {
  const pageParam = parseInt(String(route.query.page || '1'), 10)
  if (!Number.isNaN(pageParam) && pageParam > 0) {
    filterStore.page = pageParam
  }
  applyRouteCategory(props.initialCategory || route.params.category)

  if (route.hash === '#price-guide' || route.hash === '#lead-desk') {
    setTimeout(() => {
      const el = document.getElementById(route.hash.slice(1))
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 100)
  }
})

watch(() => route.params.category, (cat) => {
  applyRouteCategory(cat)
})

function applyRouteCategory(cat) {
  if (!cat) return
  const lower = String(cat).toLowerCase()
  if (lower.includes('saya') || lower.includes('khaddar')) {
    filterStore.setBrand('Saya')
  } else if (lower.includes('maria')) {
    filterStore.setBrand('Maria.B')
  } else if (lower.includes('sana')) {
    filterStore.setBrand('Sana Safinaz')
  } else if (lower.includes('velvet')) {
    filterStore.applyQuickFilter('velvet')
  } else if (lower.includes('sale')) {
    filterStore.applyQuickFilter('sale')
  }
}

const activeHeadingLabel = computed(() => {
  if (filterStore.brand !== 'all') return `${filterStore.brand} Winter 2026`
  if (filterStore.pill === 'sale') return 'Winter Sale Upto 30% Off'
  if (filterStore.pill === 'khaddar-3p') return '3 Piece Khaddar'
  if (filterStore.pill === 'pashmina') return 'Pashmina Dupatta Suits'
  if (filterStore.pill === 'twill-linen') return 'Twill & Winter Linen'
  if (filterStore.pill === 'velvet') return 'Winter Velvet Luxury'
  if (filterStore.pill === 'muzlin') return 'Sana Safinaz Muzlin Winter'
  return 'Maria.B, Sana Safinaz & Saya Khaddar'
})

const dynamicPageHeading = computed(() => {
  const cat = String(props.initialCategory || route.params.category || '').trim()
  if (cat) {
    const lower = cat.toLowerCase()
    if (lower.includes('saya')) return 'Saya Khaddar Unstitched Winter Collection 2026'
    if (lower.includes('maria')) return 'Maria.B Winter Collection 2026: Twill Linen, Khaddar & Velvet'
    if (lower.includes('sana')) return 'Sana Safinaz Mahay & Muzlin Winter Collection 2026'
    if (lower.includes('khaddar')) return '3 Piece Khaddar Unstitched Winter Suits 2026 Pakistan'
    if (lower.includes('velvet')) return 'Pakistani Luxury Winter Velvet Unstitched Suits 2026'
    if (lower.includes('sale')) return 'Winter Collection 2026 Sale: Up to 30% Off Original Suits'
    if (lower.includes('unstitched')) return 'Unstitched Winter Suits 2026: Saya, Maria.B & Sana Safinaz'
    return `${cat} Winter Collection 2026, Ahmad Cloth House`
  }
  if (route.path === '/shop') return 'Shop All Winter Collection 2026 Unstitched Suits'
  return 'Unstitched Winter Collection 2026'
})

const dynamicPageIntro = computed(() => {
  const cat = String(props.initialCategory || route.params.category || '').trim()
  if (cat) {
    const lower = cat.toLowerCase()
    if (lower.includes('saya')) {
      return `Browse ${BRAND_COUNTS.Saya} authentic Saya Khaddar unstitched 2-piece & 3-piece winter suits with verified original PKR prices (PKR 1,799 to PKR 3,499) and fast nationwide Cash on Delivery from Ahmad Cloth House, Lahore.`
    }
    if (lower.includes('maria')) {
      return `Explore ${BRAND_COUNTS['Maria.B']} original Maria.B Winter 2026 unstitched suits, featuring M.Prints embroidered twill linen, winter khaddar, and luxury velvet ensembles with verified PKR pricing and nationwide COD.`
    }
    if (lower.includes('sana')) {
      return `Shop ${BRAND_COUNTS['Sana Safinaz']} original Sana Safinaz Winter 2026 unstitched suits from the Mahay Winter printed linen and Muzlin embroidered winter shawl collections with Cash on Delivery across Pakistan.`
    }
    if (lower.includes('velvet')) {
      return 'Discover luxury embroidered Pakistani winter velvet unstitched suits by Maria.B and Sana Safinaz for winter weddings, formal dinners, and festive gatherings with nationwide COD and WhatsApp booking.'
    }
    if (lower.includes('sale')) {
      return 'Save up to 30% on authentic Winter Collection 2026 unstitched suits by Saya Khaddar, Maria.B, and Sana Safinaz, with verified original brand prices and transparent compare-at discounts.'
    }
  }
  return 'Original unstitched winter suits with real brand photography, detailed fabric specifications & verified original PKR prices. Hover or tap dots on any suit to view both photos, click + to add to bag, or order directly on WhatsApp +92 324 4902607.'
})

const filteredProducts = computed(() => {
  let list = WINTER_PRODUCTS.slice()

  if (filterStore.brand !== 'all') {
    list = list.filter(p => p.brand === filterStore.brand)
  }

  if (filterStore.pill !== 'all') {
    if (filterStore.pill === 'sale') {
      list = list.filter(p => p.originalPrice > p.price)
    } else if (filterStore.pill === 'pashmina') {
      list = list.filter(p => p.fabric.toLowerCase().includes('pashmina'))
    } else if (filterStore.pill === 'khaddar-3p') {
      list = list.filter(p => p.fabric.toLowerCase().includes('khaddar') && p.pieces.startsWith('3'))
    } else if (filterStore.pill === 'twill-linen') {
      list = list.filter(p => p.fabric.toLowerCase().includes('linen'))
    } else if (filterStore.pill === 'velvet') {
      list = list.filter(p => p.fabric.toLowerCase().includes('velvet'))
    } else if (filterStore.pill === 'muzlin') {
      list = list.filter(p => p.collection.toLowerCase().includes('muzlin'))
    }
  }

  if (filterStore.fabric !== 'all') {
    const f = filterStore.fabric.toLowerCase()
    list = list.filter(p => p.fabric.toLowerCase().includes(f))
  }

  if (filterStore.maxPrice !== 'all') {
    const cap = Number(filterStore.maxPrice)
    list = list.filter(p => p.price <= cap)
  }

  if (filterStore.onlySale) {
    list = list.filter(p => p.originalPrice > p.price)
  }

  if (filterStore.search.trim()) {
    const q = filterStore.search.trim().toLowerCase()
    list = list.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.collection.toLowerCase().includes(q) ||
      p.fabric.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    )
  }

  if (filterStore.sort === 'price-asc') {
    list.sort((a, b) => a.price - b.price)
  } else if (filterStore.sort === 'price-desc') {
    list.sort((a, b) => b.price - a.price)
  } else if (filterStore.sort === 'discount') {
    list.sort((a, b) => b.discountPct - a.discountPct)
  }

  return list
})

const totalPages = computed(() => Math.max(1, Math.ceil(filteredProducts.value.length / STORE_CONFIG.perPage)))
const currentPage = computed(() => Math.min(Math.max(1, filterStore.page), totalPages.value))
const startIdx = computed(() => (currentPage.value - 1) * STORE_CONFIG.perPage)
const endIdx = computed(() => Math.min(startIdx.value + STORE_CONFIG.perPage, filteredProducts.value.length))
const pageItems = computed(() => filteredProducts.value.slice(startIdx.value, endIdx.value))

function goToPage(pageNum) {
  const clamped = Math.min(Math.max(1, pageNum), totalPages.value)
  filterStore.page = clamped
  router.replace({ query: { ...route.query, page: String(clamped) } }).catch(() => {})
  const anchor = document.getElementById('winter-collection')
  if (anchor) anchor.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function setCardPhoto(productId, idx) {
  cardImageIndex[productId] = idx
}

function quickAdd(p) {
  cart.addToCart(p, null, 1)
  addedPulseId.value = p.id
  filterStore.showToast(`Added ${p.brand} (${p.sku}) to Bag`)
  setTimeout(() => {
    if (addedPulseId.value === p.id) addedPulseId.value = null
  }, 1100)
}

function openQuickView(p) {
  qvProduct.value = p
  qvActiveImage.value = p.images[0]
}

function closeQuickView() {
  qvProduct.value = null
}

function addFromQuickView(p) {
  cart.addToCart(p, null, 1)
  filterStore.showToast(`Added ${p.brand} (${p.sku}) to Bag`)
  closeQuickView()
}

function submitLead() {
  const msg = [
    '*WINTER COLLECTION LEAD / INQUIRY, AHMAD CLOTH HOUSE*',
    `• Name: ${lead.name.trim()}`,
    `• Phone: ${lead.phone.trim()}`,
    `• Brand Interest: ${lead.brand}`,
    `• City: ${lead.city.trim() || 'Pakistan'}`,
    `• Query: ${lead.note.trim() || 'Please share winter unstitched catalog & prices.'}`
  ].join('\n')

  window.open(waUrl(msg), '_blank', 'noopener,noreferrer')
  filterStore.showToast(`Lead sent to WhatsApp ${STORE_CONFIG.displayPhone}`)
  lead.name = ''
  lead.phone = ''
  lead.city = ''
  lead.note = ''
}
</script>
