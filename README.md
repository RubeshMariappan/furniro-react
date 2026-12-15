<div align="center">

# Furniro

**A responsive furniture store landing page, built with React from a Figma design.**

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![React Icons](https://img.shields.io/badge/React_Icons-5-E91E63?logo=react&logoColor=white)

[Live Demo](https://YOUR-PROJECT.vercel.app) · [Features](#features) · [Getting Started](#getting-started) · [Structure](#project-structure)

<img src="src/screenshots/desktop.jpg" alt="Furniro home page on desktop" width="100%">

</div>

## Features

- **Hero banner** with a "New Arrival" call-to-action card
- **Browse The Range** category cards for Dining, Living and Bedroom
- **Product grid** with discount badges, hover actions and Show More / Show Less
- **Cart and wishlist counters** that update in the navbar
- **Room inspiration** and **Tips & Tricks** carousels
- **Photo collage** for `#FurniroFurniture`
- **Mobile menu**, search bar and newsletter form

> This is a front-end demo. There is no backend, so the cart and wishlist reset on refresh, and the newsletter form does not send data.

## Screenshots

### Mobile

<img src="src/screenshots/mobile.jpg" alt="Hero, products and footer on a mobile screen" width="100%">

<details>
<summary><b>Full desktop page</b> (click to expand)</summary>
<br>
<img src="src/screenshots/full-page.jpg" alt="Full Furniro page on desktop" width="100%">
</details>

## Tech Stack

| Purpose    | Tool            |
| ---------- | --------------- |
| UI library | React           |
| Build tool | Vite            |
| Styling    | Tailwind CSS    |
| Icons      | React Icons     |
| Font       | Poppins         |

## Getting Started

**Prerequisites:** Node.js 20.19+ or 22.12+

```bash
git clone https://github.com/rubeshmariappan/furniro-react.git
cd furniro-react
npm install
npm run dev
```

Then open <http://localhost:5173>.

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the development server         |
| `npm run build`   | Create a production build in `dist/` |
| `npm run preview` | Preview the production build         |

## Project Structure

```text
src/
├── App.jsx                 # Page composition, cart and wishlist state
├── data/content.js         # Content arrays for links, cards and slides
├── hooks/useCarousel.js    # Shared carousel logic
└── components/
    ├── layout/             # Navbar, Footer, FooterColumn, Newsletter
    ├── sections/           # Hero, BrowseRange, Products,
    │                       # RoomInspiration, Tips, ShareSetup
    └── ui/                 # ProductCard, RangeCard, RoomSlide,
                            # TipCard, Dots, SectionHeading, Logo
```

## React Concepts Used

- **Reusable components** that receive data through props
- **Dynamic rendering** of repeated items with `.map()`
- **`useState`** for the cart, wishlist, menu, search, product list and form
- **`useEffect`** to close the menu and search with the Escape key
- **Custom hook** (`useCarousel`) shared by both carousels

## Responsive Design

Styles are written mobile-first with Tailwind breakpoints (`sm`, `md`, `lg`, `xl`). The layout was checked from 320px to 1440px wide.
