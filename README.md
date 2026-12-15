# Furniro - React + Tailwind CSS

## Run
    npm install
    npm run dev       # http://localhost:5173
    npm run build     # production build in dist/

## Structure
    src/
      App.jsx                 page composition; cart and wishlist state
      data/content.js         all repeated content (arrays rendered with .map)
      hooks/useCarousel.js    shared carousel state
      components/layout/      Navbar, Footer, FooterColumn, Newsletter
      components/sections/    Hero, BrowseRange, Products, RoomInspiration, Tips, ShareSetup
      components/ui/          ProductCard, RangeCard, RoomSlide, TipCard, Dots, SectionHeading, Logo

## Requirements covered
- React components, React Icons, Tailwind CSS
- `.map()` rendering for nav links, cards, slides, gallery and footer
- `useState` (cart, wishlist, menu, search, show more, carousels, newsletter), `useEffect` (Escape key)
- Responsive from 320px to 1440px

## Images
Images in `public/images` were cut from the design screenshot, so they are soft on large screens.
To use sharp ones, export them from Figma and replace the files using the same names.
