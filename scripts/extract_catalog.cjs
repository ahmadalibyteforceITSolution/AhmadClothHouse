const fs = require('fs')

const winterFile = fs.existsSync('src/constants/winterCatalog.js')
  ? 'src/constants/winterCatalog.js'
  : 'src/constants/products.js'

const content = fs.readFileSync(winterFile, 'utf8')
const catalog = {}

const regex = /\{\s*b:\s*['"]([^'"]+)['"],\s*c:\s*['"]([^'"]+)['"],\s*s:\s*['"]([^'"]+)['"],\s*t:\s*['"]([^'"]+)['"][^}]*i1:\s*(?:['"]([^'"]+)['"]|([a-zA-Z0-9_$]+))/g
let m
while ((m = regex.exec(content)) !== null) {
  const brand = m[1]
  const sku = m[3]
  const title = m[4]
  const imgUrl = m[5] || ''
  const id = `${brand.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${sku.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
  if (imgUrl) {
    catalog[id] = imgUrl
    catalog[`${brand} ${title} (${sku})`.toLowerCase().trim()] = imgUrl
  }
}

console.log('Total winter catalog entries mapped:', Object.keys(catalog).length)
fs.mkdirSync('server/data', { recursive: true })
fs.writeFileSync('server/data/productCatalog.json', JSON.stringify(catalog, null, 2), 'utf8')
console.log('Wrote server/data/productCatalog.json successfully!')
