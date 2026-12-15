import { useState } from 'react'
import Navbar from './components/layout/Navbar.jsx'
import Footer from './components/layout/Footer.jsx'
import Hero from './components/sections/Hero.jsx'
import BrowseRange from './components/sections/BrowseRange.jsx'
import Products from './components/sections/Products.jsx'
import RoomInspiration from './components/sections/RoomInspiration.jsx'
import Tips from './components/sections/Tips.jsx'
import ShareSetup from './components/sections/ShareSetup.jsx'

export default function App() {
  // Cart and wishlist live here because the Navbar and product cards both use them.
  const [cart, setCart] = useState([])
  const [liked, setLiked] = useState([])

  const addToCart = (id) => setCart((items) => [...items, id])
  const toggleLike = (id) =>
    setLiked((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]))

  return (
    <>
      <Navbar cartCount={cart.length} likedCount={liked.length} />
      <main>
        <Hero />
        <BrowseRange />
        <Products liked={liked} onAddToCart={addToCart} onToggleLike={toggleLike} />
        <RoomInspiration />
        <Tips />
        <ShareSetup />
      </main>
      <Footer />
    </>
  )
}
