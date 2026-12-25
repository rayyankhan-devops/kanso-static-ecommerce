# Kanso Supply — Static E-Commerce Storefront

## Quick Copy for GitHub Repo Setup

- **Suggested Repo Name:** `kanso-static-ecommerce`
- **Short Repo Description:** `A modern, responsive static e-commerce storefront built with HTML5, CSS3, and Vanilla JavaScript, ready for zero-build deployment on GitHub Pages.`

---

## Project Description

**Kanso Supply** is a zero-build static e-commerce storefront built with pure **HTML5**, **CSS3**, and **Vanilla JavaScript**. It is designed for instant deployment on **GitHub Pages** or any static file host without Node.js, bundlers, or external image dependencies.

Users can browse products across categories, search and sort the catalog, save items to a wishlist, inspect variants in a quick-view modal, manage a persistent shopping cart with promo codes, and test a frontend demo checkout flow.

---

## Features

- **Product Catalog & Filtering:** 8 curated tech and everyday-carry products across `Workspace`, `Audio`, `Carry`, and `Accessories` with live search, category pills, and sorting (`Featured`, `Price`, `Top Rated`).
- **Inline SVG Product Artwork:** Crisp, zero-dependency SVG illustrations ensure fast loading with no broken external image links.
- **Quick-View Modal:** Inspect product specs, switch finishes/variants, adjust quantity, and add directly to the cart.
- **Persistent Slide-Over Cart & Wishlist:** Cart items, saved wishlist items, promo codes, and light/dark theme preference persist in `localStorage`.
- **Promo Codes & Free Shipping Bar:** Dynamic progress bar toward free shipping (`$75.00`) plus working promo codes (`KANSO15` for 15% off, `FREESHIP` for free shipping).
- **Demo Checkout Flow:** Interactive order form with instant confirmation screen and generated order reference ID.
- **Light & Dark Mode:** Built-in theme toggle with responsive mobile-friendly layout.

---

## Project Structure

```text
├── index.html   # Storefront markup, modals, and slide-over cart drawer
├── styles.css   # Responsive light/dark styling and layout system
├── script.js    # Product data, filtering, cart state, and checkout logic
└── README.md    # Project info and GitHub Pages setup instructions
```

---

## Deploying to GitHub Pages

1. Initialize a new repository (`git init`) and push these files to GitHub (`main` branch).
2. Open **Settings → Pages** in your repository.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Select **`main`** and **`/ (root)`**, then click **Save**.
5. Visit your live store at `https://<your-username>.github.io/<repo-name>/`.
