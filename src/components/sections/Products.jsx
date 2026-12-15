import { useState } from 'react'
import ProductCard from '../ui/ProductCard.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import { products } from '../../data/content.js'

const PAGE = 4

export default function Products({ liked, onAddToCart, onToggleLike }) {
  const [visible, setVisible] = useState(PAGE)
  const expanded = visible >= products.length

  return (
    <section id="shop" className="mx-auto max-w-[1268px] px-4 pt-12 pb-16 md:pt-16">
      <SectionHeading title="Our Products" />
      <div className="grid grid-cols-2 gap-3 md:gap-8 lg:grid-cols-4">
        {products.slice(0, visible).map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            liked={liked.includes(product.id)}
            onAddToCart={onAddToCart}
            onToggleLike={onToggleLike}
          />
        ))}
      </div>
      <div className="mt-8 text-center">
        <button
          type="button"
          onClick={() => setVisible(expanded ? PAGE : visible + PAGE)}
          className="border border-gold px-[72px] py-3 font-semibold text-gold transition hover:bg-gold hover:text-white"
        >
          {expanded ? 'Show Less' : 'Show More'}
        </button>
      </div>
    </section>
  )
}
