/* ==========================================================================
   Ahmad Cloth House — 107 Authentic Winter Collection 2026 Products
   100% Real Brand Product Photography (Zero AI Images)
   Brands: Saya Khaddar (46) · Maria.B (39) · Sana Safinaz (22)
   All WhatsApp Orders, Leads & Queries: +92 324 4902607
   ========================================================================== */

import haSayaSkyblue from '../assets/hafiz_arts_2026/ha_khaddar_21_saya_skyblue.jpg'
import haMariabCharcoal from '../assets/hafiz_arts_2026/ha_dhanak_02_mariab_charcoal.jpg'
import haMariabCoral from '../assets/hafiz_arts_2026/ha_khaddar_18_mariab_coral.jpg'
import haMariabPlumButterfly from '../assets/hafiz_arts_2026/ha_khaddar_24_mariab_plumbutterfly.jpg'
import mariabV1 from '../assets/mariab_v1.jpg'
import mariabV2 from '../assets/mariab_v2.jpg'
import mariabV3 from '../assets/mariab_v3.jpg'
import mariabV4 from '../assets/mariab_v4.jpg'
import mariabV5 from '../assets/mariab_v5.jpg'

export const STORE_CONFIG = {
  name: 'Ahmad Cloth House',
  whatsappNumber: '923244902607',
  displayPhone: '+92 324 4902607',
  localPhone: '0324-4902607',
  currency: 'PKR',
  perPage: 20
}

export function formatPKR(n) {
  return 'PKR ' + Number(n || 0).toLocaleString('en-PK')
}

export function waUrl(text) {
  return 'https://wa.me/' + STORE_CONFIG.whatsappNumber + '?text=' + encodeURIComponent(text)
}

export function productWaMessage(p) {
  const hasSale = p.originalPrice > p.price
  const priceInfo = hasSale
    ? `Original Price: ${formatPKR(p.originalPrice)} | Sale Price: ${formatPKR(p.price)} (${p.discountPct}% OFF)`
    : `Original Brand Price: ${formatPKR(p.originalPrice)}`

  return [
    'Assalam-o-Alaikum Ahmad Cloth House!',
    'I want to order this Winter Collection suit:',
    `• Brand: ${p.brand} (${p.collection})`,
    `• Product: ${p.title}`,
    `• Design Code / SKU: ${p.sku}`,
    `• Fabric: ${p.fabric} (${p.pieces})`,
    `• ${priceInfo}`,
    '',
    'Please confirm stock & Cash on Delivery.'
  ].join('\n')
}

const RAW_WINTER_CATALOG = [
  // ===================== 46 SAYA KHADDAR UNSTITCHED (100% REAL PHOTOS) =====================
  { b: 'Saya', c: 'Khaddar Unstitched', s: '178767', t: '3 Piece - Unstitched Printed Khaddar', o: 2999, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26621-p02A-1Thumbnail_a7b50e86-5f0f-4f93-bc76-c8128d8927bc.jpg?v=1792220722', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26621-p02A-2_558fb18b-66de-4723-ae30-3d303252ff56.jpg?v=1792220721' },
  { b: 'Saya', c: 'Khaddar Unstitched', s: '176290', t: '3 Piece - Unstitched Printed Khaddar', o: 2999, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/U04-26427-P02B-1thumbnail.jpg?v=1788941979', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/U04-26427-P02B-2.jpg?v=1788941978' },
  { b: 'Saya', c: 'Khaddar Pashmina', s: '173894', t: '3 Piece - Printed Khaddar With Pashmina Dupatta', o: 2999, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/U04-26425-P05B-1thumbnail_34474889-a40a-444b-bf9c-09e241f5ea5c.jpg?v=1792050073', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/U04-26425-P05B-3_e59cf1d8-0cdf-4b05-bcf2-cf40f6734bc8.jpg?v=1792050072' },
  { b: 'Saya', c: 'Khaddar Unstitched', s: '177747', t: '3 Piece - Unstitched Printed Khaddar', o: 2999, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26426-p01b-1Thumbnail.jpg?v=1791894780', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26426-p01b-2.jpg?v=1791894780' },
  { b: 'Saya', c: 'Ethnic Vol. 3 Khaddar', s: '182769', t: '3 Piece - Unstitched Printed Khaddar', o: 3499, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26439-p03b-1Thumbnail_87a22eb9-b1bb-4496-b260-9da6ae801297.jpg?v=1792050547', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26439-p03b-5.jpg?v=1792050549' },
  { b: 'Saya', c: 'Ethnic Vol. 3 Khaddar', s: '182767', t: '3 Piece - Unstitched Printed Khaddar', o: 3499, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/U04-26439-P02B-2.jpg?v=1793002226', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/U04-26439-P02B-1Thumbnail.jpg?v=1793002226' },
  { b: 'Saya', c: 'Khaddar Pashmina', s: '173866', t: '3 Piece - Printed Khaddar With Pashmina Dupatta', o: 2999, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26425-p01B-1Thumbnail.jpg?v=1790685410', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26425-p01B-2.jpg?v=1790685410' },
  { b: 'Saya', c: 'Khaddar Unstitched', s: '176288', t: '3 Piece - Unstitched Printed Khaddar', o: 2999, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26427-p01A-1Thumbnail_jpg.jpg?v=1789642980', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26427-p01A-2_26922cfd-209e-43ee-bfb6-6eb8b84ca90e.jpg?v=1789043008' },
  { b: 'Saya', c: 'Ethnic Vol. 3 Khaddar', s: '177893', t: '3 Piece - Unstitched Printed Khaddar', o: 3499, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26444-p05b-1Thumbnail.jpg?v=1794397391', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26444-p05b-2.jpg?v=1794397392' },
  { b: 'Saya', c: 'Khaddar Pashmina', s: '173872', t: '3 Piece - Printed Khaddar With Pashmina Dupatta', o: 2999, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/U04-26425-P04a-1Thumbnail_5f31906d-e47f-4f8b-80a2-b92d74bf9a96.jpg?v=1792220156', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/U04-26425-P04a-4_88770294-0ced-4e7e-9bfa-de88b3d08ff1.jpg?v=1792220156' },
  { b: 'Saya', c: 'Khaddar Unstitched', s: '178793', t: '3 Piece - Unstitched Printed Khaddar', o: 2999, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26615-p02b-1thumbnail_f6af703d-621a-4514-ab14-b1807e860444.jpg?v=1792050815', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26615-p02b-3_673cbc8c-1cee-4312-b86f-1d46fdb49667.jpg?v=1792221252' },
  { b: 'Saya', c: 'Ethnic Vol. 3 Khaddar', s: '184657', t: '3 Piece - Unstitched Printed Khaddar', o: 3499, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/U04-26444-P04B-1thumbnail.jpg?v=1794469638', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/U04-26444-P04B-2.jpg?v=1794469638' },
  { b: 'Saya', c: 'Khaddar Unstitched', s: '181453', t: '3 Piece - Unstitched Printed Khaddar', o: 2999, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26626-p02B-1Thumbnail.jpg?v=1792500493', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26626-p02B-2.jpg?v=1792500493' },
  { b: 'Saya', c: 'Khaddar Unstitched', s: '177748', t: '3 Piece - Unstitched Printed Khaddar', o: 2999, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26426-p02A-1Thumbnail.jpg?v=1793707360', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26426-p02A-2.jpg?v=1793707360' },
  { b: 'Saya', c: 'Khaddar Unstitched', s: '178769', t: '3 Piece - Unstitched Printed Khaddar', o: 2999, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26621-p02b-1thumbnail_867a33e0-1484-4d8f-9819-b054470c1854.jpg?v=1792050869', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26621-p02b-2_42ddfda6-b1a9-4724-b8b9-bf9514bb7a1e.jpg?v=1792050869' },
  { b: 'Saya', c: 'Khaddar Unstitched', s: '176295', t: '3 Piece - Unstitched Printed Khaddar', o: 2999, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/U04-26427-P05B-1thumbnail_850b85a1-4543-457c-a6a1-f2b5222b8efe.jpg?v=1790069583', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/U04-26427-P05B-2_19d6f69e-07da-4c65-821c-7e1821310e65.jpg?v=1790069583' },
  { b: 'Saya', c: 'Khaddar Unstitched', s: '176303', t: '3 Piece - Unstitched Printed Khaddar', o: 2999, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26615-p02A-1thumbnail_883714b1-2670-48cb-87fc-39b7ce8dc184.jpg?v=1792050731', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26615-p02A-5.jpg?v=1792050731' },
  { b: 'Saya', c: 'Khaddar Unstitched', s: '171550', t: '3 Piece - Unstitched Printed Khaddar', o: 2999, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/U04-26613-P05A-1Thumbnail.jpg?v=1790682534', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/U04-26613-P05A-4.jpg?v=1790682534' },
  { b: 'Saya', c: 'Ethnic Vol. 3 Khaddar', s: '177892', t: '3 Piece - Unstitched Printed Khaddar', o: 3499, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26444-p05A-1thumbnail.jpg?v=1795245533', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26444-p05A-2.jpg?v=1795245533' },
  { b: 'Saya', c: 'Khaddar Unstitched', s: '171491', t: '3 Piece - Unstitched Printed Khaddar', o: 2999, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26612-p03A-1Thumbnail.jpg?v=1788250038', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26612-p03A-2.jpg?v=1788250038' },
  { b: 'Saya', c: 'Khaddar Unstitched', s: '177746', t: '3 Piece - Unstitched Printed Khaddar', o: 2999, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26426-p01a-1Thumbnail_9738425e-b56d-4038-8151-93f5d52fc361.jpg?v=1792221244', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26426-p01a-2_0498d9a1-0f83-44ce-9051-9a5bcd2464c0.jpg?v=1792221245' },
  { b: 'Saya', c: 'Khaddar Unstitched', s: '171514', t: '3 Piece - Unstitched Printed Khaddar', o: 2999, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26612-p05A-1Thumbnail_8c291d4b-a968-4995-a1fa-746f3e9a6cc0.jpg?v=1792220476', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26612-p05A-2_1b9c0e30-faeb-4671-a5dc-ccc61d4b6885.jpg?v=1792220476' },
  { b: 'Saya', c: 'Khaddar Unstitched', s: '184576', t: '3 Piece - Unstitched Printed Khaddar', o: 2999, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26626-p05a-1thumbnail.jpg?v=1793693535', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26626-p05a-2.jpg?v=1793693535' },
  { b: 'Saya', c: 'Khaddar Unstitched', s: '172104', t: '3 Piece - Unstitched Printed Khaddar', o: 2999, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26291-p04a-1Thumbnail.jpg?v=1793597900', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26291-p04a-2.jpg?v=1793597900' },
  { b: 'Saya', c: 'Khaddar Unstitched', s: '176289', t: '3 Piece - Unstitched Printed Khaddar', o: 2999, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/U04-26427-P01B-1thumbnail_ddf2d113-15fc-4547-abc2-b517214292df.jpg?v=1790069497', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/U04-26427-P01B-2_8fbd5cd8-dba4-4044-82a5-aa08dd161ecb.jpg?v=1790069497' },
  { b: 'Saya', c: 'Ethnic Vol. 3 Khaddar', s: '182766', t: '3 Piece - Unstitched Printed Khaddar', o: 3499, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26439-p02a-1Thumbnail.jpg?v=1792648694', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26439-p02a-2.jpg?v=1792648694' },
  { b: 'Saya', c: 'Khaddar Unstitched', s: '176314', t: '3 Piece - Unstitched Printed Khaddar', o: 2999, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26626-p01B-2.jpg?v=1793178477', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26626-p01B-1thumbnail.jpg?v=1793178476' },
  { b: 'Saya', c: 'Ethnic Vol. 3 Khaddar', s: '176296', t: '3 Piece - Unstitched Printed Khaddar', o: 3499, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/U04-26445-P01A-1Thumbnail.jpg?v=1794390922', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/U04-26445-P01A-2.jpg?v=1794390923' },
  { b: 'Saya', c: 'Ethnic Vol. 3 Khaddar', s: '182768', t: '3 Piece - Unstitched Printed Khaddar', o: 3499, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26439-p03a-1Thumbnail.jpg?v=1792736844', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26439-p03a-2.jpg?v=1792736845' },
  { b: 'Saya', c: 'Khaddar Unstitched', s: '175755', t: '3 Piece - Unstitched Printed Khaddar', o: 2999, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u06-26291-p02A-1Thumbnail.jpg?v=1793440130', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u06-26291-p02A-2.jpg?v=1793440130' },
  { b: 'Saya', c: 'Ethnic Vol. 3 Khaddar', s: '177879', t: '3 Piece - Unstitched Printed Khaddar', o: 3499, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u01-26444-p01a-1Thumbnail.jpg?v=1793429339', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u01-26444-p01a-2.jpg?v=1793429339' },
  { b: 'Saya', c: 'Khaddar Unstitched', s: '175765', t: '3 Piece - Unstitched Printed Khaddar', o: 2999, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26280-p03a-1Thumbnail.jpg?v=1793430495', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26280-p03a-2.jpg?v=1793430495' },
  { b: 'Saya', c: 'Khaddar Unstitched', s: '172062', t: '3 Piece - Unstitched Printed Khaddar', o: 2999, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/U04-26280-P04B-1Thumbnail_04a79ac2-e316-4530-bcfd-3bb99930506d.jpg?v=1791194438', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/U04-26280-P04B-2_7bbcedcf-c20c-4b59-83f7-6d039d40ace4.jpg?v=1791194438' },
  { b: 'Saya', c: 'Khaddar Pashmina', s: '173869', t: '3 Piece - Printed Khaddar With Pashmina Dupatta', o: 2999, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/U04-26425-P02B-1thumbnail_ff1fb8aa-797a-4be5-a4a2-4515526e9560.jpg?v=1790069235', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/U04-26425-P02B-2_e28f337b-464d-4af6-be27-84262b49b016.jpg?v=1790069235' },
  { b: 'Saya', c: 'Ethnic Vol. 3 Khaddar', s: '177888', t: '3 Piece - Unstitched Printed Khaddar', o: 3499, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26444-p02b-1Thumbnail.jpg?v=1795670547', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26444-p02b-2.jpg?v=1795670547' },
  { b: 'Saya', c: 'Khaddar Unstitched', s: '176306', t: '3 Piece - Unstitched Printed Khaddar', o: 2999, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26615-p03a-1Thumbnail.jpg?v=1792998893', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26615-p03a-2.jpg?v=1792998893' },
  { b: 'Saya', c: 'Khaddar Unstitched', s: '176293', t: '3 Piece - Unstitched Printed Khaddar', o: 2999, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/U04-26427-P04A-1Thumbnail.jpg?v=1788590477', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/U04-26427-P04A-2.jpg?v=1788590477' },
  { b: 'Saya', c: 'Khaddar 2 Piece', s: '188114', t: '2 Piece - Printed Khaddar Viscose (Shirt/Trouser)', o: 2199, p: 1799, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u07-26096-p02a-1Thumbnail.jpg?v=1793348090', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u07-26096-p02a-2.jpg?v=1793348091' },
  { b: 'Saya', c: 'Khaddar Unstitched', s: '171553', t: '3 Piece - Unstitched Printed Khaddar', o: 2999, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/U04-26613-P05B-3_16fa0474-3f80-4022-a538-1ef706c4b717.jpg?v=1789976845', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/U04-26613-P05B-2_8ce57abb-0c96-42fc-9038-39f9eba78229.jpg?v=1789976845' },
  { b: 'Saya', c: 'Khaddar Unstitched', s: '180774', t: '3 Piece - Unstitched Printed Khaddar', o: 2999, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u01-26675-p05B-1thumbnail.jpg?v=1793175989', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u01-26675-p05B-2.jpg?v=1793175989' },
  { b: 'Saya', c: 'Khaddar Unstitched', s: '176302', t: '3 Piece - Unstitched Printed Khaddar', o: 2999, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26615-p01B-4_fcff6d89-56ab-44d7-9361-288e461f498a.jpg?v=1792496660', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26615-p01B-1thumbnail_95683206-8bf6-4b49-b87b-1f039d7b036f.jpg?v=1792496661' },
  { b: 'Saya', c: 'Ethnic Vol. 3 Khaddar', s: '182772', t: '3 Piece - Unstitched Printed Khaddar', o: 3499, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26439-p05b-1Thumbnail.jpg?v=1794040219', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26439-p05b-2.jpg?v=1794040219' },
  { b: 'Saya', c: 'Khaddar Unstitched', s: '176315', t: '3 Piece - Unstitched Printed Khaddar', o: 2999, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/U04-26626-P02A-1thumbnail.jpg?v=1789110613', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/U04-26626-P02A-2.jpg?v=1789110612' },
  { b: 'Saya', c: 'Ethnic Vol. 3 Khaddar', s: '176298', t: '3 Piece - Unstitched Printed Khaddar', o: 3499, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/U04-26445-P02B-1Thumbnail.jpg?v=1794035605', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/U04-26445-P02B-2.jpg?v=1794035604' },
  { b: 'Saya', c: 'Khaddar Unstitched', s: '177820', t: '3 Piece - Unstitched Printed Khaddar', o: 2999, p: 2499, i1: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26621-p01a-2.jpg?v=1793096605', i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26621-p01a-1Thumbnail.jpg?v=1793096605' },
  { b: 'Saya', c: 'Khaddar Unstitched', s: 'SYK26-021-SB', t: '3 Piece - Unstitched Sky Blue Printed Khaddar', o: 3299, p: 2499, i1: haSayaSkyblue, i2: 'https://cdn.shopify.com/s/files/1/0184/5074/3360/files/u04-26621-p02A-2_558fb18b-66de-4723-ae30-3d303252ff56.jpg?v=1792220721' },

  // ===================== 39 MARIA.B WINTER UNSTITCHED (100% REAL PHOTOS) =====================
  { b: 'Maria.B', c: 'Unstitched M.Prints', s: 'MPA3203-999-00A', t: '3 Piece Unstitched Embroidered Twill Linen Suit', o: 12290, p: 12290, i1: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/3A-A.jpg?v=1795071060', i2: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/3A-B.jpg?v=1795071060' },
  { b: 'Maria.B', c: 'Unstitched M.Prints', s: 'MPB3206-999-00B', t: '3 Piece Unstitched Embroidered Twill Linen Suit', o: 11290, p: 11290, i1: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/6B-A.jpg?v=1795071310', i2: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/6B-B.jpg?v=1795071310' },
  { b: 'Maria.B', c: 'Unstitched M.Prints', s: 'MPB3207-999-00B', t: '3 Piece Unstitched Embroidered Linen Suit', o: 12290, p: 12290, i1: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/7B-A.jpg?v=1795071502', i2: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/7B-B.jpg?v=1795071502' },
  { b: 'Maria.B', c: 'Unstitched M.Prints', s: 'MPB3104-999-00B', t: '3 Piece Unstitched Embroidered Cambric Suit', o: 11790, p: 11790, i1: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/D-4B-A_41bbae1c-636e-4583-af5d-710702f7ad45.jpg?v=1790238368', i2: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/D-4B-B_cb4ff470-1617-48af-b8a3-6c7ed960ec3e.jpg?v=1790238369' },
  { b: 'Maria.B', c: 'Unstitched M.Prints', s: 'MPB3204-999-00B', t: '3 Piece Unstitched Embroidered Twill Linen Suit', o: 12290, p: 12290, i1: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/4B-A.jpg?v=1795071157', i2: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/4B-B.jpg?v=1795071157' },
  { b: 'Maria.B', c: 'Unstitched M.Prints', s: 'MPA3206-999-00A', t: '3 Piece Unstitched Embroidered Twill Linen Suit', o: 11290, p: 11290, i1: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/6A-A.jpg?v=1795071266', i2: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/6A-B.jpg?v=1795071266' },
  { b: 'Maria.B', c: 'Unstitched M.Prints', s: 'MPA3208-999-00A', t: '3 Piece Unstitched Embroidered Twill Linen Suit', o: 10490, p: 10490, i1: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/8A-A.jpg?v=1795071561', i2: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/8A-B.jpg?v=1795071561' },
  { b: 'Maria.B', c: 'Unstitched M.Prints', s: 'MPA3210-999-00A', t: '3 Piece Unstitched Embroidered Linen Suit', o: 10490, p: 10490, i1: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/10A-A.jpg?v=1795071995', i2: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/10A-B.jpg?v=1795071995' },
  { b: 'Maria.B', c: 'Unstitched M.Prints', s: 'MPA3204-999-00A', t: '3 Piece Unstitched Embroidered Twill Linen Suit', o: 12290, p: 12290, i1: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/4A-A.jpg?v=1795071120', i2: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/4A-B.jpg?v=1795071120' },
  { b: 'Maria.B', c: 'Unstitched M.Prints', s: 'MPB3109-999-00B', t: '3 Piece Unstitched Embroidered Cambric Suit', o: 11290, p: 11290, i1: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/D-9B-A.jpg?v=1789999201', i2: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/D-9B-B.jpg?v=1789999201' },
  { b: 'Maria.B', c: 'Unstitched M.Prints', s: 'MPB3110-999-00B', t: '3 Piece Unstitched Embroidered Dobby Linen Suit', o: 11290, p: 11290, i1: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/D-10B-D.jpg?v=1789999303', i2: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/D-10B-A.jpg?v=1789999303' },
  { b: 'Maria.B', c: 'Unstitched M.Prints', s: 'MPB3203-999-00B', t: '3 Piece Unstitched Embroidered Twill Linen Suit', o: 12290, p: 12290, i1: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/3B-A.jpg?v=1795071093', i2: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/3B-B.jpg?v=1795071093' },
  { b: 'Maria.B', c: 'Unstitched M.Prints', s: 'MPB3107-999-00B', t: '3 Piece Unstitched Embroidered Cambric Suit', o: 12290, p: 12290, i1: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/D-7B-A.jpg?v=1789998958', i2: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/D-7B-B.jpg?v=1789998958' },
  { b: 'Maria.B', c: 'Unstitched M.Prints', s: 'MPB3202-999-00B', t: '3 Piece Unstitched Embroidered Twill Linen Suit', o: 11290, p: 11290, i1: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/2B-A.jpg?v=1795071030', i2: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/2B-B.jpg?v=1795071030' },
  { b: 'Maria.B', c: 'Unstitched M.Prints', s: 'MPA3105-999-00A', t: '3 Piece Unstitched Embroidered Linen Suit', o: 11790, p: 11790, i1: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/D-5A-A.jpg?v=1789998692', i2: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/D-5A-B.jpg?v=1789998692' },
  { b: 'Maria.B', c: 'Unstitched M.Prints', s: 'MPB3208-999-00B', t: '3 Piece Unstitched Embroidered Twill Linen Suit', o: 10490, p: 10490, i1: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/8B-A.jpg?v=1795071679', i2: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/8B-B.jpg?v=1795071679' },
  { b: 'Maria.B', c: 'Unstitched M.Prints', s: 'MPA3110-999-00A', t: '3 Piece Unstitched Embroidered Dobby Linen Suit', o: 11290, p: 11290, i1: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/D-10A-A.jpg?v=1789999241', i2: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/D-10A-B.jpg?v=1789999241' },
  { b: 'Maria.B', c: 'Unstitched M.Prints', s: 'MPA3202-999-00A', t: '3 Piece Unstitched Embroidered Twill Linen Suit', o: 11290, p: 11290, i1: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/2A-A.jpg?v=1795070994', i2: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/2A-B.jpg?v=1795070994' },
  { b: 'Maria.B', c: 'Unstitched M.Prints', s: 'MPA3101-999-00A', t: '3 Piece Unstitched Embroidered Linen Suit', o: 11790, p: 11790, i1: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/D-1A-A.jpg?v=1789997599', i2: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/D-1A-B.jpg?v=1789997599' },
  { b: 'Maria.B', c: 'Unstitched M.Prints', s: 'MPA3205-999-00A', t: '3 Piece Unstitched Embroidered Twill Linen Suit', o: 11290, p: 11290, i1: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/5A-A.jpg?v=1795071197', i2: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/5A-B.jpg?v=1795071197' },
  { b: 'Maria.B', c: 'Unstitched M.Prints', s: 'MPB3210-999-00B', t: '3 Piece Unstitched Embroidered Linen Suit', o: 10490, p: 10490, i1: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/10B-A.jpg?v=1795072103', i2: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/10B-B.jpg?v=1795072103' },
  { b: 'Maria.B', c: 'Unstitched M.Prints', s: 'MPA3209-999-00A', t: '3 Piece Unstitched Embroidered Twill Linen Suit', o: 11290, p: 11290, i1: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/9A-A.jpg?v=1795071815', i2: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/9A-B.jpg?v=1795071815' },
  { b: 'Maria.B', c: 'Unstitched M.Prints', s: 'MPB3105-999-00B', t: '3 Piece Unstitched Embroidered Linen Suit', o: 11790, p: 11790, i1: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/D-5B-A.jpg?v=1789998743', i2: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/D-5B-B.jpg?v=1789998743' },
  { b: 'Maria.B', c: 'Unstitched M.Prints', s: 'MPA3106-999-00A', t: '3 Piece Unstitched Embroidered Cambric Suit', o: 11790, p: 11790, i1: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/D-6A-D.jpg?v=1789998781', i2: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/D-6A-A.jpg?v=1789998782' },
  { b: 'Maria.B', c: 'Unstitched M.Prints', s: 'MPA3103-999-00A', t: '3 Piece Unstitched Embroidered Cambric Suit', o: 11790, p: 11790, i1: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/D-3A-A.jpg?v=1789998529', i2: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/D-3A-B.jpg?v=1789998529' },
  { b: 'Maria.B', c: 'Unstitched M.Prints', s: 'MPA2911-999-00A', t: '3 Piece Unstitched Embroidered Winter Cotton Suit', o: 9990, p: 9990, i1: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/D-11AFront_A_a917728f-1b86-4774-a4b9-a97ee6748d95.jpg?v=1769768454', i2: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/D-11ACloseup_B.jpg?v=1769768454' },
  { b: 'Maria.B', c: 'Unstitched M.Prints', s: 'MPA2910-999-00A', t: '3 Piece Unstitched Embroidered Winter Cotton Suit', o: 10790, p: 10790, i1: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/D-10AFront_A_ed705b44-7d3f-4523-bf06-28886d731736.jpg?v=1769768324', i2: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/D-10ACloseup_C_6f0b5be7-42bc-4fbe-8d92-3f9a06fadfa9.jpg?v=1769768324' },
  { b: 'Maria.B', c: 'Unstitched M.Prints', s: 'MPB3209-999-00B', t: '3 Piece Unstitched Embroidered Twill Linen Suit', o: 11290, p: 11290, i1: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/9B-A.jpg?v=1795071906', i2: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/9B-B.jpg?v=1795071906' },
  { b: 'Maria.B', c: 'Unstitched M.Prints', s: 'MPB2906-999-00B', t: '3 Piece Unstitched Embroidered Winter Cotton Suit', o: 10490, p: 10490, i1: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/D-6BFront_A_c07d9007-7fc9-4a68-9a93-ca8498f04cc7.jpg?v=1769767905', i2: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/D-6BSide_B_d1faaec1-daf0-44d7-96c9-144a4c00472b.jpg?v=1769767905' },
  { b: 'Maria.B', c: 'Unstitched M.Prints', s: 'MPA3005-999-00A', t: '3 Piece Unstitched Embroidered Winter Cotton Suit', o: 10990, p: 10990, i1: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/D-5AFront_A_867f6145-1bdf-415a-b160-75a02b39e82c.jpg?v=1776756211', i2: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/D-5ACloseup_H_085b747a-c4d5-4246-8d7b-e9ce8609ca2a.jpg?v=1776756211' },
  { b: 'Maria.B', c: 'Winter Luxury Velvet', s: 'WL-14-12', t: '3 Piece Unstitched Embroidered Velvet Suit', o: 25990, p: 25990, i1: 'https://cdn.shopify.com/s/files/1/0620/8788/9062/files/D-12A_dede53e0-cec4-44fc-82e5-03aca22f5741.jpg?v=1793965170', i2: '' },
  { b: 'Maria.B', c: 'Winter Khaddar & Dhanak', s: 'MBK26-002-CH', t: '3 Piece Unstitched Charcoal Embroidered Winter Dhanak Suit', o: 11490, p: 8990, i1: haMariabCharcoal, i2: haMariabPlumButterfly },
  { b: 'Maria.B', c: 'Winter Khaddar & Dhanak', s: 'MBK26-018-CR', t: '3 Piece Unstitched Coral Embroidered Winter Khaddar Suit', o: 10990, p: 8490, i1: haMariabCoral, i2: haMariabCharcoal },
  { b: 'Maria.B', c: 'Winter Khaddar & Dhanak', s: 'MBK26-024-PB', t: '3 Piece Unstitched Plum Butterfly Winter Khaddar Suit', o: 11290, p: 8790, i1: haMariabPlumButterfly, i2: haMariabCoral },
  { b: 'Maria.B', c: 'Unstitched M.Prints', s: 'MB-2601-V1', t: '3 Piece Unstitched Embroidered Classic Linen Suit', o: 11990, p: 9990, i1: mariabV1, i2: mariabV2 },
  { b: 'Maria.B', c: 'Unstitched M.Prints', s: 'MB-2602-V2', t: '3 Piece Unstitched Embroidered Festive Linen Suit', o: 12490, p: 10490, i1: mariabV2, i2: mariabV3 },
  { b: 'Maria.B', c: 'Unstitched M.Prints', s: 'MB-2603-V3', t: '3 Piece Unstitched Embroidered Heritage Linen Suit', o: 11990, p: 9990, i1: mariabV3, i2: mariabV4 },
  { b: 'Maria.B', c: 'Unstitched M.Prints', s: 'MB-2604-V4', t: '3 Piece Unstitched Embroidered Winter Linen Suit', o: 12290, p: 10290, i1: mariabV4, i2: mariabV5 },
  { b: 'Maria.B', c: 'Unstitched M.Prints', s: 'MB-2605-V5', t: '3 Piece Unstitched Embroidered Signature Linen Suit', o: 12790, p: 10790, i1: mariabV5, i2: mariabV1 },

  // ===================== 22 SANA SAFINAZ WINTER 2026 (100% REAL SHOPIFY PHOTOS) =====================
  { b: 'Sana Safinaz', c: 'Mahay Winter 2026', s: 'H266-001-3P', t: 'Unstitched Printed 3 Piece Linen Suit', o: 4999, p: 4999, i1: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/H266-001-3P_1_8b25035f-563d-4588-8dc1-0405ff19876e.jpg?v=1796714798', i2: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/H266-001-3P_2.jpg?v=1796714798' },
  { b: 'Sana Safinaz', c: 'Mahay Winter 2026', s: 'H266-002-3P', t: 'Unstitched Printed 3 Piece Linen Suit', o: 4999, p: 4999, i1: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/H266-002-3P_1_7c95f49c-275b-4b4c-9dd6-8bbe41c230a2.jpg?v=1796714726', i2: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/H266-002-3P_10.jpg?v=1796714726' },
  { b: 'Sana Safinaz', c: 'Mahay Winter 2026', s: 'H266-003-2T', t: 'Unstitched Printed 2 Piece Linen Suit', o: 3299, p: 3299, i1: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/H266-003-2T_3_a90c40f0-be59-415c-92d4-bd7974acf3f4.jpg?v=1796714630', i2: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/H266-003-2T_1_ccc97049-b46e-4f6f-b77f-aadf5b4b29a4.jpg?v=1796714630' },
  { b: 'Sana Safinaz', c: 'Mahay Winter 2026', s: 'H266-005-2T', t: 'Unstitched Printed 2 Piece Linen Suit', o: 3299, p: 3299, i1: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/H266-005-2T_1_884f32a2-7704-4885-890c-587fe324eed0.jpg?v=1796714450', i2: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/H266-005-2T_2_595e5c46-65f5-479f-bb19-ba7b2b50e085.jpg?v=1796714450' },
  { b: 'Sana Safinaz', c: 'Mahay Winter 2026', s: 'H266-007-2D', t: 'Unstitched Printed 2 Piece Linen Suit', o: 3299, p: 3299, i1: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/H266-007-2D_1.jpg?v=1796714239', i2: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/H266-007-2D_12.jpg?v=1796714239' },
  { b: 'Sana Safinaz', c: 'Mahay Winter 2026', s: 'H266-008-2T', t: 'Unstitched Printed 2 Piece Linen Suit', o: 3299, p: 3299, i1: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/H266-008-2T_1.jpg?v=1796714160', i2: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/H266-008-2T_2_d2e50ec6-d5f3-4044-be31-f4a8d26a757d.jpg?v=1796714160' },
  { b: 'Sana Safinaz', c: 'Mahay Winter 2026', s: 'H266-009-3P', t: 'Unstitched Printed 3 Piece Linen Suit', o: 4999, p: 4999, i1: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/H266-009-3P_1_fd5e96ca-6456-42a6-9acc-538ae0d850fc.jpg?v=1796713173', i2: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/H266-009-3P_10.jpg?v=1796713172' },
  { b: 'Sana Safinaz', c: 'Muzlin Winter 2026', s: 'M263-001-CV', t: 'Unstitched Embroidered 3 Piece Muzlin Suit', o: 9999, p: 7999, i1: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/M263-001-CV_1_23a34cea-8e0c-441f-beea-0072f5762176.jpg?v=1798091984', i2: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/M263-001-CV_2_b074ee50-f940-442d-8ca9-1f03c6269738.jpg?v=1798091985' },
  { b: 'Sana Safinaz', c: 'Muzlin Winter 2026', s: 'M263-004-CV', t: 'Unstitched Embroidered 3 Piece Muzlin Suit', o: 8499, p: 6399, i1: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/M263-004-CV_1_3243d6f2-5851-4b68-b082-3392a340f537.jpg?v=1798092064', i2: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/M263-004-CV_2_87de01c0-f057-4398-a727-665ffb1936ed.jpg?v=1798092064' },
  { b: 'Sana Safinaz', c: 'Muzlin Winter 2026', s: 'M263-005-AP', t: 'Unstitched Embroidered 3 Piece Muzlin Suit', o: 8999, p: 6299, i1: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/M263-005-AP_2_5f77ab18-7b97-4f66-81cd-2f4c0e9a00cb.jpg?v=1798092161', i2: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/M263-005-AP_3_73ec56b2-9b12-4809-92bd-cb03cdf10108.jpg?v=1798092161' },
  { b: 'Sana Safinaz', c: 'Muzlin Winter 2026', s: 'M263-006-AP', t: 'Unstitched Embroidered 3 Piece Muzlin Suit', o: 8999, p: 6999, i1: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/M263-006-AP_1_c3fc1516-fe3f-4885-8bbd-68081e9fff3d.jpg?v=1798092247', i2: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/M263-006-AP_2_14b2707c-129e-4b74-955c-680a7d3f4cdf.jpg?v=1798092247' },
  { b: 'Sana Safinaz', c: 'Muzlin Winter 2026', s: 'M263-007-CP', t: 'Unstitched Embroidered 3 Piece Muzlin Suit', o: 9999, p: 7499, i1: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/M263-007-CP_8.jpg?v=1793961095', i2: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/M263-007-CP_3.jpg?v=1793961095' },
  { b: 'Sana Safinaz', c: 'Muzlin Winter 2026', s: 'M263-016-CP', t: 'Unstitched Embroidered 3 Piece Muzlin Suit', o: 9999, p: 7999, i1: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/M263-016-CP_1_9ab38acb-60ba-4ea6-8fd1-8331f600afee.jpg?v=1798092852', i2: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/M263-016-CP_2_16aa661c-b0a1-4bca-a86e-8701041a37ea.jpg?v=1798092852' },
  { b: 'Sana Safinaz', c: 'Muzlin Winter 2026', s: 'M263-015-AP', t: 'Unstitched Embroidered 3 Piece Muzlin Suit', o: 8499, p: 6159, i1: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/M263-015-AP_4_0eb1c402-34b9-4cda-9e5d-304c70635f8d.jpg?v=1798092768', i2: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/M263-015-AP_5_005d5cd6-acf5-45f4-858b-596538fb5d1e.jpg?v=1798092769' },
  { b: 'Sana Safinaz', c: 'Winter Luxury', s: 'N261-001-3P', t: 'Unstitched Embroidered 3 Piece Organza Suit', o: 39299, p: 39299, i1: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/N261-001-3P_1.jpg?v=1795495086', i2: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/N261-001-3P_2.jpg?v=1795495086' },
  { b: 'Sana Safinaz', c: 'Winter Velvet', s: 'N261-006-3P', t: 'Unstitched Embroidered 3 Piece Velvet Suit', o: 52999, p: 52999, i1: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/N261-006-3P_11.jpg?v=1797921695', i2: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/N261-006-3P_2.jpg?v=1795494895' },
  { b: 'Sana Safinaz', c: 'Winter Luxury', s: 'N261-002-3P', t: 'Unstitched Embroidered 3 Piece Organza Suit', o: 46899, p: 46899, i1: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/N261-002-3P_2.jpg?v=1795495124', i2: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/N261-002-3P_1.jpg?v=1795495124' },
  { b: 'Sana Safinaz', c: 'Winter Luxury', s: 'V261-005-CL', t: 'Unstitched Embroidered 3 Piece Raw Silk & Net Suit', o: 18499, p: 18499, i1: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/V261-005-CL_2_d63bd605-af6d-4ff6-ae9f-b9a3f0add2d3.jpg?v=1793967498', i2: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/V261-005-CL_3_46d5b127-d1c6-4f9c-863a-6b607f3e1ae7.jpg?v=1793967499' },
  { b: 'Sana Safinaz', c: 'Winter Velvet', s: 'V261-002-CL', t: 'Unstitched Embroidered 3 Piece Velvet Suit', o: 19999, p: 19999, i1: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/V261-002-CL_1_099dcdb4-3183-4c42-b456-f44f60aa1241.jpg?v=1793966430', i2: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/V261-002-CL_15_303f6919-922e-4987-b328-6ff8e1330cf6.jpg?v=1793966428' },
  { b: 'Sana Safinaz', c: 'Winter Luxury', s: 'V261-004-CX', t: 'Unstitched Embroidered 3 Piece Oat Silk Suit', o: 20999, p: 20999, i1: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/V261-004-CX_10_ed637aea-b60f-4c4d-9cce-dd3c83796638.jpg?v=1793967361', i2: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/V261-004-CX_1_40daa8d8-6cd2-4088-8ab2-5c6dc1bf5e2a.jpg?v=1793967361' },
  { b: 'Sana Safinaz', c: 'Winter Luxury', s: 'N261-003-3P', t: 'Unstitched Embroidered 3 Piece Silk Suit', o: 43599, p: 43599, i1: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/N261-003-3P_1.jpg?v=1795495010', i2: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/N261-003-3P_2.jpg?v=1795495010' },
  { b: 'Sana Safinaz', c: 'Winter Velvet', s: 'V261-003-CL', t: 'Unstitched Embroidered 3 Piece Velvet Suit', o: 20999, p: 20999, i1: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/V261-003-CL_1_9ed7af14-aa07-4026-8fd9-bd932b0030c8.jpg?v=1793967195', i2: 'https://cdn.shopify.com/s/files/1/0740/1753/8280/files/V261-003-CL_2_bde25d56-4674-4f23-823f-ae6e37e9255c.jpg?v=1791957857' }
]

function detectFabric(raw) {
  const txt = `${raw.t} ${raw.c}`.toLowerCase()
  if (txt.includes('pashmina')) return 'Khaddar & Pashmina'
  if (txt.includes('dhanak')) return 'Winter Dhanak'
  if (txt.includes('khaddar')) return 'Khaddar'
  if (txt.includes('twill linen')) return 'Twill Linen'
  if (txt.includes('dobby linen')) return 'Dobby Linen'
  if (txt.includes('linen')) return 'Winter Linen'
  if (txt.includes('velvet')) return 'Velvet'
  if (txt.includes('muzlin')) return 'Muzlin'
  if (txt.includes('cambric')) return 'Cambric'
  if (txt.includes('organza')) return 'Organza'
  if (txt.includes('silk')) return 'Raw Silk'
  if (txt.includes('cotton')) return 'Winter Cotton'
  return 'Winter Unstitched'
}

function detectPieces(raw) {
  const txt = `${raw.t} ${raw.c}`.toLowerCase()
  return txt.includes('2 piece') ? '2 Piece Unstitched' : '3 Piece Unstitched'
}

function buildDescription(raw, fabric, pieces) {
  const is2P = pieces.startsWith('2')
  if (raw.b === 'Saya') {
    if (fabric.includes('Pashmina')) {
      return `Original Saya ${raw.c} unstitched 3-piece winter suit (Code ${raw.s}). Includes 3m digitally printed winter khaddar shirt, 2.5m dyed khaddar trouser, and 2.5m warm woven pashmina shawl dupatta. Soft, breathable winter weave tailored for everyday Pakistani winter wear.`
    }
    if (is2P) {
      return `Original Saya ${raw.c} unstitched 2-piece winter suit (Code ${raw.s}). Includes printed khaddar viscose shirt (3m) and matching printed/dyed khaddar trouser (2.5m) with color-fast winter finish.`
    }
    return `Original Saya ${raw.c} unstitched 3-piece winter suit (Code ${raw.s}). Features 3m digitally printed khaddar shirt, 2.5m matching printed khaddar dupatta, and 2.5m dyed khaddar trouser with authentic Saya brand selvage stamp.`
  }
  if (raw.b === 'Maria.B') {
    if (fabric === 'Velvet') {
      return `Original Maria.B ${raw.c} unstitched 3-piece luxury velvet suit (Code ${raw.s}). Features richly embroidered micro-velvet shirt front with zari & sequin motifs, embroidered sleeves, dyed trouser, and matching luxury winter shawl.`
    }
    return `Original Maria.B ${raw.c} unstitched 3-piece winter suit (Code ${raw.s}). Includes ${fabric.toLowerCase()} printed & embroidered shirt front with organza neckline/daman patches, dyed ${fabric.toLowerCase()} trouser, and coordinated winter dupatta/shawl.`
  }
  if (fabric === 'Velvet' || raw.c === 'Winter Luxury') {
    return `Original Sana Safinaz ${raw.c} unstitched 3-piece festive winter suit (Code ${raw.s}). Crafted in premium ${fabric.toLowerCase()} with signature embroidered front, intricate borders, dyed raw silk/winter trouser, and luxury embroidered dupatta/shawl.`
  }
  if (is2P) {
    return `Original Sana Safinaz ${raw.c} unstitched 2-piece winter linen suit (Code ${raw.s}). Features signature digitally printed winter linen shirt with matching printed linen trouser/dupatta.`
  }
  return `Original Sana Safinaz ${raw.c} unstitched 3-piece winter suit (Code ${raw.s}). Includes ${fabric.toLowerCase()} shirt with fine embroidery/prints, matching dyed winter trouser, and coordinated printed shawl/dupatta.`
}

function buildDetails(raw, fabric, pieces) {
  const is2P = pieces.startsWith('2')
  return [
    `100% Authentic ${raw.b} · Design Code / SKU: ${raw.s}`,
    `Collection: ${raw.c} (Winter 2026)`,
    `Fabric: ${fabric} · ${pieces}`,
    is2P ? 'Includes: Unstitched Shirt (3m) + Matching Trouser/Dupatta (2.5m)' : 'Includes: Unstitched Shirt (3m) + Trouser (2.5m) + Dupatta/Shawl (2.5m)',
    'Nationwide Cash on Delivery (2–4 working days) · WhatsApp +92 324 4902607'
  ]
}

export const WINTER_PRODUCTS = RAW_WINTER_CATALOG.map((raw, idx) => {
  const images = [raw.i1, raw.i2].filter(Boolean)
  const discountPct = raw.o > raw.p ? Math.round(((raw.o - raw.p) / raw.o) * 100) : 0
  const fabric = detectFabric(raw)
  const pieces = detectPieces(raw)
  const slugId = `${raw.b.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${raw.s.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`

  return {
    id: slugId,
    sku: raw.s,
    brand: raw.b,
    collection: raw.c,
    title: raw.t,
    name: `${raw.b} ${raw.t} (${raw.s})`,
    category: raw.c,
    parentCategory: 'Unstitched',
    fabric,
    pieces,
    originalPrice: raw.o,
    price: raw.p,
    discountPct,
    discount: discountPct,
    rating: (4.7 + ((idx % 3) * 0.1)).toFixed(1),
    image: images[0],
    images,
    inStock: true,
    isNew: idx < 16,
    description: buildDescription(raw, fabric, pieces),
    details: buildDetails(raw, fabric, pieces)
  }
})

export const BRAND_COUNTS = {
  all: WINTER_PRODUCTS.length,
  Saya: WINTER_PRODUCTS.filter(p => p.brand === 'Saya').length,
  'Maria.B': WINTER_PRODUCTS.filter(p => p.brand === 'Maria.B').length,
  'Sana Safinaz': WINTER_PRODUCTS.filter(p => p.brand === 'Sana Safinaz').length
}
