import { useState } from 'react'
import { FiHeart } from 'react-icons/fi'
import { FaHeart } from 'react-icons/fa'
import { MdShare, MdCompareArrows, MdCheck } from 'react-icons/md'
import { formatPrice } from '../../utils.js'

export default function ProductCard({ product, liked, onAddToCart, onToggleLike }) {
  const { id, name, desc, price, oldPrice, badge, image } = product
  const [open, setOpen] = useState(false) // tap support for touch screens
  const [added, setAdded] = useState(false)
  const [note, setNote] = useState('')

  const add = () => {
    onAddToCart(id)
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  const flash = (text) => {
    setNote(text)
    setTimeout(() => setNote(''), 1500)
  }

  const share = () => {
    navigator.clipboard?.writeText(`${window.location.href.split('#')[0]}#product-${id}`)
    flash('Link copied')
  }

  const actions = [
    { label: 'Share', Icon: MdShare, onClick: share },
    { label: 'Compare', Icon: MdCompareArrows, onClick: () => flash('Added to compare') },
    { label: 'Like', Icon: liked ? FaHeart : FiHeart, onClick: () => onToggleLike(id), pressed: liked },
  ]

  return (
    <article
      id={`product-${id}`}
      className="group relative flex flex-col bg-card"
      onClick={() => setOpen((v) => !v)}
      onMouseLeave={() => setOpen(false)}
    >
      <div className="relative aspect-[285/301] overflow-hidden">
        <img src={image} alt={name} loading="lazy" className="size-full object-cover" />
        {badge && (
          <span
            className={`absolute top-3 right-3 grid size-9 place-items-center rounded-full text-xs font-medium text-white md:top-6 md:right-6 md:size-12 md:text-base ${badge === 'New' ? 'bg-[#2ec1ac]' : 'bg-[#e97171]'}`}
          >
            {badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col px-3 pt-3 pb-5 md:px-4 md:pt-4 md:pb-8">
        <h3 className="line-clamp-1 text-lg font-semibold md:text-2xl" title={name}>{name}</h3>
        <p className="mt-1 text-xs font-medium text-muted md:mt-2 md:text-base">{desc}</p>
        <p className="mt-auto flex flex-wrap items-center justify-between gap-x-2 pt-2">
          <span className="text-sm font-semibold md:text-xl">{formatPrice(price)}</span>
          {oldPrice && <s className="text-xs text-[#b0b0b0] md:text-base">{formatPrice(oldPrice)}</s>}
        </p>
      </div>

      <div
        className={`absolute inset-0 z-10 flex flex-col items-center justify-center gap-6 bg-[#3a3a3a]/72 p-2 transition group-focus-within:pointer-events-auto group-focus-within:opacity-100 group-hover:pointer-events-auto group-hover:opacity-100 ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={(e) => e.target !== e.currentTarget && e.stopPropagation()}
      >
        <button type="button" onClick={add} className="flex w-full max-w-[202px] items-center justify-center gap-2 bg-white py-3 text-sm font-semibold text-gold md:text-base">
          {added ? <><MdCheck /> Added</> : 'Add to cart'}
        </button>
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs font-semibold text-white md:text-base">
          {actions.map(({ label, Icon, onClick, pressed }) => (
            <button key={label} type="button" onClick={onClick} aria-pressed={pressed} className="flex items-center gap-1">
              <Icon aria-hidden="true" /> {label}
            </button>
          ))}
        </div>
        <span role="status" className="h-4 text-xs text-white">{note}</span>
      </div>
    </article>
  )
}
