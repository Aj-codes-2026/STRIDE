# STRIDE

A premium footwear demo store built with React and Vite. It includes a product catalogue with filters, a working cart with quantity limits and a discount code, a checkout flow, and a responsive layout for phones, tablets, and desktops.

**Live demo:** https://stride-five-snowy.vercel.app

## Demo limitations

- This is a demo store. No real payments are taken and no real orders are placed.
- The order confirmation is simulated. No email is sent to the address entered at checkout.
- Card details entered at checkout are not stored or sent anywhere.
- Product images and brand names are used for demonstration only. The footer carries a disclaimer.
- The contact details and social links are placeholders.

## Features

- **Product catalogue:** filter by colour, type, brand, size, and gender, with a "Clear filters" option when nothing matches.
- **Product modal:** choose a colour and size, set a quantity, and add to cart. The modal stays open so you can add more variants.
- **Cart:** a drop-down panel with quantity controls, per-product quantity limits, and stock limits where set.
- **Persistent cart:** the cart, discount, and checkout draft survive a page refresh.
- **Discount code:** enter a valid code for 10% off the subtotal and tax.
- **Checkout:** validated contact, shipping, and card fields, with a confirmation screen.
- **Featured product, hero carousel, and gallery:** animated on scroll, with reduced-motion support.
- **Dark mode:** a theme toggle that is saved between visits.
- **Accessibility:** keyboard navigation, focus management in dialogs, labelled controls, and screen-reader announcements for cart updates.
- **Responsive layout:** tuned for phones (including very narrow screens), tablets, and desktops, with a hamburger menu on phones.

## Tech stack

- React 19
- Vite
- Plain CSS (no framework)
- Motion (Framer Motion) for animations
- react-icons for the navigation icons

## Getting started

Requires Node.js 18 or later.

```bash
npm install
npm run dev
```

Then open the address Vite prints, usually `http://localhost:5173`.

Other scripts:

```bash
npm run build     # production build
npm run preview   # preview the production build
npm run lint      # run ESLint
```

## Project structure

```
src/
├── assets/        # images and icon files
├── components/    # page sections and UI components
├── context/       # cart, theme, checkout, selection, and scroll state
├── data/          # product catalogue
├── hooks/         # shared hooks (local storage, focus trap)
├── utils/         # shared helpers (price formatting, quantity limits)
├── config.js      # tax, discount, promo code, shipping, contact details
├── App.jsx
├── index.css
└── main.jsx
```

## Screenshots

_Add screenshots here: desktop, tablet, and phone._
