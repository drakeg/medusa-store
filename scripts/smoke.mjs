// Run only against a demo installation. Leaves a test cart and optionally an order.
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"

const env = Object.fromEntries(readFileSync(".env", "utf8").split(/\r?\n/).filter(x => x.includes("=") && !x.startsWith("#")).map(x => [x.slice(0,x.indexOf("=")), x.slice(x.indexOf("=")+1)]))
const api = env.BACKEND_URL
const headers = {"x-publishable-api-key": env.MEDUSA_PUBLISHABLE_KEY, "content-type": "application/json"}
async function request(path, body) {
  const response = await fetch(api + path, {headers, ...(body === undefined ? {} : {method:"POST",body:JSON.stringify(body)}), signal: AbortSignal.timeout(120000)})
  assert.ok(response.ok, `${path}: HTTP ${response.status} ${(await response.clone().text()).slice(0,400)}`)
  return response.json()
}
assert.ok(env.MEDUSA_PUBLISHABLE_KEY?.startsWith("pk_"))
assert.equal((await fetch(api+"/health")).status,200)
const {regions} = await request("/store/regions")
const region = regions.find(r => r.countries.some(c => c.iso_2 === "us"))
assert.equal(region?.currency_code,"usd")
const {products} = await request("/store/products?region_id="+region.id+"&fields=*variants.calculated_price,*variants.inventory_quantity")
const product = products.find(p => p.variants?.some(v => v.calculated_price?.calculated_amount > 0))
assert.ok(product, "No priced demo products")
const variant = product.variants.find(v => v.calculated_price?.calculated_amount > 0)
let {cart} = await request("/store/carts", {region_id:region.id})
;({cart} = await request("/store/carts/"+cart.id+"/line-items", {variant_id:variant.id, quantity:1}))
assert.ok(cart.items?.length, "Cart line item missing")
const address = {first_name:"Smoke",last_name:"Test",address_1:"100 Test Avenue",city:"Orlando",province:"FL",postal_code:"32801",country_code:"us",phone:"5550100000"}
;({cart} = await request("/store/carts/"+cart.id,{email:"smoke@example.invalid",shipping_address:address,billing_address:address}))
const {shipping_options} = await request("/store/shipping-options?cart_id="+cart.id)
assert.ok(shipping_options.length, "No shipping methods")
;({cart} = await request("/store/carts/"+cart.id+"/shipping-methods",{option_id:shipping_options[0].id}))
assert.ok(cart.total > 0, "Cart has no total")
console.log("PASS: health, US region, product pricing, cart, address, shipping and totals")
if (process.argv.includes("--complete-demo-order")) {
  const {payment_collection} = await request("/store/payment-collections",{cart_id:cart.id})
  await request("/store/payment-collections/"+payment_collection.id+"/payment-sessions",{provider_id:"pp_system_default"})
  const result = await request("/store/carts/"+cart.id+"/complete",{})
  assert.equal(result.type,"order",JSON.stringify(result).slice(0,400))
  console.log("PASS: manual demo order",result.order.id)
}
for (const path of ["/","/us/store","/us/products/"+product.handle,"/us/cart","/us/account"]) {
  const response = await fetch(env.STOREFRONT_URL+path,{signal:AbortSignal.timeout(120000)})
  assert.equal(response.status,200,path)
  const html = await response.text()
  assert.ok(html.includes("<html"),path+" missing HTML")
  console.log("PASS: storefront",path)
}
