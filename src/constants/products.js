import { WINTER_PRODUCTS, STORE_CONFIG } from './winterCatalog'

export const products = WINTER_PRODUCTS
export const bridalCoutureProducts2026 = WINTER_PRODUCTS.filter(p => p.fabric === 'Velvet' || p.collection.includes('Luxury'))
export { WINTER_PRODUCTS, STORE_CONFIG }
export default products
