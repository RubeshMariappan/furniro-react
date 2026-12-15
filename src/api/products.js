const URL = 'https://dummyjson.com/products/category/furniture'

// Convert an API product into the shape the UI cards use.
const toCard = (p) => {
  const discount = Math.round(p.discountPercentage)
  const isNew = Date.now() - new Date(p.meta?.createdAt).getTime() < 365 * 24 * 60 * 60 * 1000
  return {
    id: p.id,
    name: p.title,
    desc: p.brand ?? p.tags?.[1] ?? p.category,
    price: discount > 0 ? p.price * (1 - p.discountPercentage / 100) : p.price,
    oldPrice: discount > 0 ? p.price : undefined,
    badge: discount >= 10 ? `-${discount}%` : isNew ? 'New' : undefined,
    image: p.thumbnail,
  }
}

export async function fetchFurniture(signal) {
  const res = await fetch(URL, { signal })
  if (!res.ok) throw new Error(`Request failed (${res.status})`)
  const data = await res.json()
  return data.products.map(toCard)
}
