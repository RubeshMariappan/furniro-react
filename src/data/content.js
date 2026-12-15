const img = (name) => `${import.meta.env.BASE_URL}images/${name}.jpg`

export const heroImage = img('hero')

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Shop', href: '#shop' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export const ranges = [
  { id: 'dining', title: 'Dining', image: img('range-dining') },
  { id: 'living', title: 'Living', image: img('range-living') },
  { id: 'bedroom', title: 'Bedroom', image: img('range-bedroom') },
]

export const products = [
  { id: 1, name: 'Syltherine', desc: 'Stylish cafe chair', price: 2500000, oldPrice: 3500000, badge: '-30%', image: img('syltherine') },
  { id: 2, name: 'Leviosa', desc: 'Stylish cafe chair', price: 2500000, image: img('leviosa') },
  { id: 3, name: 'Lolito', desc: 'Luxury big sofa', price: 7000000, oldPrice: 14000000, badge: '-50%', image: img('lolito') },
  { id: 4, name: 'Respira', desc: 'Outdoor bar table and stool', price: 500000, badge: 'New', image: img('respira') },
  // Items 5-8 are placeholders, revealed by "Show More".
  { id: 5, name: 'Grifo', desc: 'Night lamp', price: 1500000, image: img('gal-dining') },
  { id: 6, name: 'Muggo', desc: 'Small vase', price: 150000, badge: 'New', image: img('gal-frame') },
  { id: 7, name: 'Pingky', desc: 'Cute bed set', price: 7000000, oldPrice: 14000000, badge: '-50%', image: img('gal-bedroom') },
  { id: 8, name: 'Potty', desc: 'Minimalist flower pot', price: 500000, badge: 'New', image: img('tip-working') },
]

export const rooms = [
  { id: 1, category: 'Bed Room', title: 'Inner Peace', image: img('gal-bedroom') },
  { id: 2, category: 'Dining', title: 'Warm Table', image: img('gal-dining') },
  { id: 3, category: 'Living', title: 'Soft Corner', image: img('range-living') },
  { id: 4, category: 'Kitchen', title: 'Open Shelf', image: img('gal-kitchen') },
]

export const tips = [
  { id: 1, title: 'How to create a living room to love', date: '20 jan 2020', image: img('range-living') },
  { id: 2, title: 'Solution for clean look working', date: '20 jan 2020', image: img('tip-working') },
  { id: 3, title: 'Make your cooking activity more fun with good setup', date: '20 jan 2020', image: img('tip-cooking') },
  { id: 4, title: 'Bring warmth into your bedroom', date: '20 jan 2020', image: img('range-bedroom') },
]

// Desktop collage positions, as percentages of a 1440 x 745 canvas.
export const gallery = [
  { id: 1, image: img('range-dining'), pos: { left: '0%', top: '0%', width: '14%', height: '57%' } },
  { id: 2, image: img('range-bedroom'), pos: { left: '0%', top: '60%', width: '22%', height: '37%' } },
  { id: 3, image: img('range-living'), pos: { left: '15.5%', top: '12%', width: '18%', height: '45%' } },
  { id: 4, image: img('respira'), pos: { left: '23.5%', top: '60%', width: '21%', height: '40%' } },
  { id: 5, image: img('syltherine'), pos: { left: '35%', top: '8%', width: '11.5%', height: '49%' } },
  { id: 6, image: img('gal-dining'), pos: { left: '47.4%', top: '21%', width: '21.8%', height: '56%' } },
  { id: 7, image: img('gal-bedroom'), pos: { left: '70.5%', top: '13%', width: '21.8%', height: '50%' } },
  { id: 8, image: img('gal-frame'), pos: { left: '70.5%', top: '65%', width: '13.2%', height: '35%' } },
  { id: 9, image: img('gal-kitchen'), pos: { left: '85%', top: '65%', width: '15%', height: '28%' } },
  { id: 10, image: img('gal-window'), pos: { left: '93.4%', top: '0%', width: '6.6%', height: '62%' } },
]

export const footerColumns = [
  { title: 'Information', links: ['About', 'Product', 'Blog'] },
  { title: 'My Account', links: ['My account', 'Checkout', 'Cart', 'My catalog'] },
  { title: 'Stay Connected', links: ['Facebook', 'Instagram', 'Twitter'] },
]
