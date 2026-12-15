import { useEffect, useState } from 'react'
import { FiSearch, FiHeart, FiMenu, FiX } from 'react-icons/fi'
import { TbUserExclamation } from 'react-icons/tb'
import { PiShoppingCart } from 'react-icons/pi'
import Logo from '../ui/Logo.jsx'
import { navLinks } from '../../data/content.js'

function IconButton({ label, Icon, count, onClick, className = '' }) {
  return (
    <button type="button" aria-label={label} onClick={onClick} className={`relative p-1 text-black ${className}`}>
      <Icon className="size-6 md:size-7" />
      {count > 0 && (
        <span className="absolute -top-1 -right-1 grid h-4 min-w-4 place-items-center rounded-full bg-gold px-1 text-[10px] font-semibold text-white">
          {count}
        </span>
      )}
    </button>
  )
}

export default function Navbar({ cartCount, likedCount }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      setMenuOpen(false)
      setSearchOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const links = navLinks.map((link) => (
    <li key={link.label}>
      <a href={link.href} onClick={() => setMenuOpen(false)} className="block py-3 font-medium text-black hover:text-gold md:py-0">
        {link.label}
      </a>
    </li>
  ))

  return (
    <nav className="sticky top-0 z-50 bg-white">
      <div className="mx-auto grid h-16 max-w-[1440px] grid-cols-[1fr_auto] items-center px-4 md:h-[100px] md:grid-cols-[1fr_auto_1fr] md:px-8 xl:px-[54px]">
        <Logo />
        <ul className="hidden gap-8 md:flex xl:gap-[75px]">{links}</ul>
        <div className="flex items-center justify-end gap-3 xl:gap-10">
          <IconButton label="Account" Icon={TbUserExclamation} className="hidden sm:block" />
          <IconButton label="Search" Icon={FiSearch} onClick={() => setSearchOpen((v) => !v)} />
          <IconButton label="Wishlist" Icon={FiHeart} count={likedCount} />
          <IconButton label="Cart" Icon={PiShoppingCart} count={cartCount} />
          <IconButton label="Menu" Icon={menuOpen ? FiX : FiMenu} onClick={() => setMenuOpen((v) => !v)} className="md:hidden" />
        </div>
      </div>
      {searchOpen && (
        <div className="absolute inset-x-0 top-full border-t border-gray-100 bg-white p-4 shadow-md">
          <input autoFocus type="search" placeholder="Search furniture…" className="mx-auto block w-full max-w-xl border border-gray-300 px-4 py-3 outline-gold" />
        </div>
      )}
      {menuOpen && <ul className="absolute inset-x-0 top-full border-t border-gray-100 bg-white px-4 py-2 shadow-md md:hidden">{links}</ul>}
    </nav>
  )
}
