import { useState } from 'react'
import ProductCard from '../ui/ProductCard.jsx'
import ProductSkeleton from '../ui/ProductSkeleton.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import useProducts from '../../hooks/useProducts.js'

const PAGE = 4

export default function Products({ liked, onAddToCart, onToggleLike }) {
  const { products, status, retry } = useProducts()
  const [visible, setVisible] = useState(PAGE)
  const expanded = visible >= products.length

  return (
    <section id="shop" className="mx-auto max-w-[1268px] px-4 pt-12 pb-16 md:pt-16">
      <SectionHeading title="Our Products" />

      {status === 'error' && (
        <div role="alert" className="py-10 text-center">
          <p className="mb-4 text-muted">We couldn&apos;t load the products. Please check your connection.</p>
          <button type="button" onClick={retry} className="bg-gold px-10 py-3 font-semibold text-white">Try again</button>
        </div>
      )}

      {status !== 'error' && (
        <div className="grid grid-cols-2 gap-3 md:gap-8 lg:grid-cols-4">
          {status === 'loading'
            ? Array.from({ length: PAGE }, (_, i) => <ProductSkeleton key={i} />)
            : products.slice(0, visible).map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  liked={liked.includes(product.id)}
                  onAddToCart={onAddToCart}
                  onToggleLike={onToggleLike}
                />
              ))}
        </div>
      )}

      {status === 'success' && products.length > PAGE && (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setVisible(expanded ? PAGE : visible + PAGE)}
            className="border border-gold px-[72px] py-3 font-semibold text-gold transition hover:bg-gold hover:text-white"
          >
            {expanded ? 'Show Less' : 'Show More'}
          </button>
        </div>
      )}
    </section>
  )
}
