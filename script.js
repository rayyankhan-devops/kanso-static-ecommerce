/**
 * Kanso Supply — Static E-Commerce Storefront
 * Pure Vanilla JS with localStorage persistence, promo codes,
 * quick-view modals, wishlist filtering, and demo checkout.
 */


// this is an javascript file that contains the logic for the e-commerce storefront
// this is an js file that contains the logic for the e-commerce storefront
const STORAGE_KEYS = {
  CART: "kanso_cart_v1",
  WISHLIST: "kanso_wishlist_v1",
  PROMO: "kanso_promo_v1",
  THEME: "kanso_theme_v1"
};

const FREE_SHIPPING_THRESHOLD = 75;
const STANDARD_SHIPPING = 8;

const PROMO_CODES = {
  KANSO15: { type: "percent", value: 0.15, label: "15% off" },
  FREESHIP: { type: "shipping", value: 0, label: "Free shipping" }
};

const PRODUCTS = [
  {
    id: "kanso-tactile-75",
    title: "Kanso Tactile 75 Keyboard",
    category: "Workspace",
    price: 149,
    compareAt: 179,
    rating: 4.9,
    reviews: 128,
    badge: "Best Seller",
    featuredRank: 1,
    description:
      "Gasket-mounted 75% mechanical keyboard with hot-swappable tactile switches, PBT keycaps, and tri-mode wireless connectivity.",
    specs: ["CNC anodized aluminum frame", "4000mAh USB-C battery", "Mac & Windows keycaps included"],
    variants: ["Slate Gray", "Warm Ivory", "Graphite"],
    art: "keyboard",
    tint: "#2563eb"
  },
  {
    id: "studio-anc-headphones",
    title: "Monolith ANC Headphones",
    category: "Audio",
    price: 189,
    compareAt: 220,
    rating: 4.8,
    reviews: 94,
    badge: "Sale",
    featuredRank: 2,
    description:
      "Closed-back wireless headphones featuring adaptive noise cancellation, 45-hour battery life, and memory-foam ear cushions.",
    specs: ["40mm custom neodymium drivers", "Multipoint Bluetooth 5.3", "10-min USB-C fast charge"],
    variants: ["Matte Black", "Stone Silver"],
    art: "headphones",
    tint: "#0f766e"
  },
  {
    id: "nomad-tech-pack",
    title: "Nomad 20L Tech Backpack",
    category: "Carry",
    price: 124,
    compareAt: null,
    rating: 4.7,
    reviews: 76,
    badge: "New",
    featuredRank: 3,
    description:
      "Weatherproof recycled ripstop pack with a suspended 16-inch laptop sleeve, luggage pass-through, and magnetic quick pocket.",
    specs: ["840D ballistic carbonate nylon", "YKK AquaGuard zippers", "20L carry-on friendly"],
    variants: ["Charcoal", "Olive Moss", "Sand"],
    art: "backpack",
    tint: "#b45309"
  },
  {
    id: "halo-desk-lamp",
    title: "Halo Asymmetric Light Bar",
    category: "Workspace",
    price: 68,
    compareAt: null,
    rating: 4.8,
    reviews: 63,
    badge: null,
    featuredRank: 4,
    description:
      "Glare-free monitor light bar with stepless color temperature control and wireless rotary dimmer puck.",
    specs: ["CRI 97+ flicker-free LEDs", "2700K–6500K stepless tuning", "Weighted universal monitor clamp"],
    variants: ["Space Black", "Brushed Alloy"],
    art: "lightbar",
    tint: "#ca8a04"
  },
  {
    id: "pulse-usb-dac",
    title: "Pulse Pocket DAC & Amp",
    category: "Audio",
    price: 59,
    compareAt: 74,
    rating: 4.6,
    reviews: 41,
    badge: "Sale",
    featuredRank: 5,
    description:
      "Ultra-compact hi-res USB-C digital-to-analog converter delivering clean studio amplification for IEMs and headphones.",
    specs: ["32-bit / 384kHz PCM support", "3.5mm + 4.4mm balanced output", "Braided Kevlar USB-C cable"],
    variants: ["Gunmetal", "Silver"],
    art: "dac",
    tint: "#7c3aed"
  },
  {
    id: "merino-desk-mat",
    title: "Merino Felt Desk Mat",
    category: "Accessories",
    price: 38,
    compareAt: null,
    rating: 4.9,
    reviews: 152,
    badge: "Top Rated",
    featuredRank: 6,
    description:
      "3mm thick Australian merino wool felt pad with anti-slip cork backing to warm up your desk and dampen keyboard acoustics.",
    specs: ["900 x 400mm large footprint", "Natural cork grip underside", "Fray-resistant stitched edge"],
    variants: ["Heather Charcoal", "Warm Oatmeal"],
    art: "mat",
    tint: "#475569"
  },
  {
    id: "sling-organizer",
    title: "Cable & SSD Tech Sling",
    category: "Carry",
    price: 44,
    compareAt: null,
    rating: 4.7,
    reviews: 58,
    badge: null,
    featuredRank: 7,
    description:
      "Accordion-style organizer pouch built for chargers, power banks, SD cards, and portable SSDs without tangled cords.",
    specs: ["Water-resistant shell", "Elastic loops + mesh pockets", "Detachable crossbody strap"],
    variants: ["Obsidian", "Slate Blue"],
    art: "pouch",
    tint: "#0284c7"
  },
  {
    id: "magsafe-dock",
    title: "Alloy 2-in-1 Desk Stand",
    category: "Accessories",
    price: 52,
    compareAt: 64,
    rating: 4.6,
    reviews: 49,
    badge: "Sale",
    featuredRank: 8,
    description:
      "Weighted machined aluminum magnetic charging dock for phone and earbuds with hidden rear cable channel.",
    specs: ["15W Qi2 magnetic fast charge", "Non-slip silicone weighted base", "Includes 1.5m braided USB-C"],
    variants: ["Silver", "Midnight"],
    art: "stand",
    tint: "#db2777"
  }
];

const state = {
  category: "all",
  search: "",
  sort: "featured",
  wishlistOnly: false,
  cart: loadJson(STORAGE_KEYS.CART, []),
  wishlist: loadJson(STORAGE_KEYS.WISHLIST, []),
  promoCode: localStorage.getItem(STORAGE_KEYS.PROMO) || "",
  modalProductId: null,
  modalVariant: "",
  modalQty: 1
};

const els = {
  searchInput: document.getElementById("search-input"),
  clearSearch: document.getElementById("clear-search"),
  themeToggle: document.getElementById("theme-toggle"),
  wishlistFilterBtn: document.getElementById("wishlist-filter-btn"),
  wishlistCount: document.getElementById("wishlist-count"),
  cartToggle: document.getElementById("cart-toggle"),
  cartCount: document.getElementById("cart-count"),
  heroVisual: document.getElementById("hero-visual"),
  heroAddBtn: document.getElementById("hero-add-btn"),
  heroPromoBtn: document.getElementById("hero-promo-btn"),
  categoryTabs: document.getElementById("category-tabs"),
  sortSelect: document.getElementById("sort-select"),
  resultsCount: document.getElementById("results-count"),
  productGrid: document.getElementById("product-grid"),
  emptyState: document.getElementById("empty-state"),
  resetFiltersBtn: document.getElementById("reset-filters-btn"),
  cartBackdrop: document.getElementById("cart-backdrop"),
  cartDrawer: document.getElementById("cart-drawer"),
  closeCart: document.getElementById("close-cart"),
  drawerItemCount: document.getElementById("drawer-item-count"),
  shippingProgressText: document.getElementById("shipping-progress-text"),
  shippingProgressFill: document.getElementById("shipping-progress-fill"),
  cartItems: document.getElementById("cart-items"),
  cartEmpty: document.getElementById("cart-empty"),
  browseBtn: document.getElementById("browse-btn"),
  cartFooter: document.getElementById("cart-footer"),
  promoForm: document.getElementById("promo-form"),
  promoInput: document.getElementById("promo-input"),
  promoFeedback: document.getElementById("promo-feedback"),
  summarySubtotal: document.getElementById("summary-subtotal"),
  summaryDiscountRow: document.getElementById("summary-discount-row"),
  activePromoLabel: document.getElementById("active-promo-label"),
  summaryDiscount: document.getElementById("summary-discount"),
  summaryShipping: document.getElementById("summary-shipping"),
  summaryTotal: document.getElementById("summary-total"),
  checkoutBtn: document.getElementById("checkout-btn"),
  clearCartBtn: document.getElementById("clear-cart-btn"),
  productModal: document.getElementById("product-modal"),
  modalVisual: document.getElementById("modal-visual"),
  modalCategory: document.getElementById("modal-category"),
  modalTitle: document.getElementById("modal-title"),
  modalRating: document.getElementById("modal-rating"),
  modalPrice: document.getElementById("modal-price"),
  modalCompare: document.getElementById("modal-compare"),
  modalDesc: document.getElementById("modal-desc"),
  modalSpecs: document.getElementById("modal-specs"),
  selectedVariantName: document.getElementById("selected-variant-name"),
  modalVariants: document.getElementById("modal-variants"),
  modalQtyMinus: document.getElementById("modal-qty-minus"),
  modalQtyValue: document.getElementById("modal-qty-value"),
  modalQtyPlus: document.getElementById("modal-qty-plus"),
  modalAddBtn: document.getElementById("modal-add-btn"),
  checkoutModal: document.getElementById("checkout-modal"),
  checkoutFormWrap: document.getElementById("checkout-form-wrap"),
  checkoutForm: document.getElementById("checkout-form"),
  checkoutItemsCount: document.getElementById("checkout-items-count"),
  checkoutTotalLabel: document.getElementById("checkout-total-label"),
  checkoutSuccess: document.getElementById("checkout-success"),
  orderIdDisplay: document.getElementById("order-id-display"),
  continueShoppingBtn: document.getElementById("continue-shopping-btn"),
  toast: document.getElementById("toast")
};

let toastTimer = null;

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(state.cart));
  localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(state.wishlist));
  if (state.promoCode) {
    localStorage.setItem(STORAGE_KEYS.PROMO, state.promoCode);
  } else {
    localStorage.removeItem(STORAGE_KEYS.PROMO);
  }
}

function formatMoney(amount) {
  return `$${amount.toFixed(2)}`;
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.classList.add("hidden");
  }, 2400);
}

/**
 * Generates crisp inline SVG artwork for each product so the static site
 * never depends on external image CDNs.
 */
function getProductSvg(art, tint) {
  const icons = {
    keyboard: `
      <svg viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="16" y="28" width="168" height="84" rx="12" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="3"/>
        <rect x="26" y="40" width="18" height="14" rx="3" fill="${tint}"/>
        <rect x="49" y="40" width="18" height="14" rx="3" fill="currentColor" fill-opacity="0.22"/>
        <rect x="72" y="40" width="18" height="14" rx="3" fill="currentColor" fill-opacity="0.22"/>
        <rect x="95" y="40" width="18" height="14" rx="3" fill="currentColor" fill-opacity="0.22"/>
        <rect x="118" y="40" width="18" height="14" rx="3" fill="currentColor" fill-opacity="0.22"/>
        <rect x="141" y="40" width="33" height="14" rx="3" fill="currentColor" fill-opacity="0.32"/>
        <rect x="26" y="61" width="24" height="14" rx="3" fill="currentColor" fill-opacity="0.22"/>
        <rect x="55" y="61" width="18" height="14" rx="3" fill="currentColor" fill-opacity="0.22"/>
        <rect x="78" y="61" width="18" height="14" rx="3" fill="currentColor" fill-opacity="0.22"/>
        <rect x="101" y="61" width="18" height="14" rx="3" fill="currentColor" fill-opacity="0.22"/>
        <rect x="124" y="61" width="18" height="14" rx="3" fill="currentColor" fill-opacity="0.22"/>
        <rect x="147" y="61" width="27" height="14" rx="3" fill="${tint}" fill-opacity="0.85"/>
        <rect x="26" y="82" width="28" height="14" rx="3" fill="currentColor" fill-opacity="0.22"/>
        <rect x="59" y="82" width="70" height="14" rx="3" fill="currentColor" fill-opacity="0.35"/>
        <rect x="134" y="82" width="40" height="14" rx="3" fill="currentColor" fill-opacity="0.22"/>
      </svg>`,
    headphones: `
      <svg viewBox="0 0 180 150" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M40 84V74a50 50 0 0 1 100 0v10" stroke="currentColor" stroke-width="8" stroke-linecap="round"/>
        <rect x="26" y="74" width="26" height="46" rx="12" fill="${tint}" fill-opacity="0.88" stroke="currentColor" stroke-width="3"/>
        <rect x="128" y="74" width="26" height="46" rx="12" fill="${tint}" fill-opacity="0.88" stroke="currentColor" stroke-width="3"/>
        <circle cx="39" cy="97" r="6" fill="#fff" fill-opacity="0.45"/>
        <circle cx="141" cy="97" r="6" fill="#fff" fill-opacity="0.45"/>
      </svg>`,
    backpack: `
      <svg viewBox="0 0 180 150" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M72 30a18 18 0 0 1 36 0" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
        <rect x="48" y="30" width="84" height="96" rx="22" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-width="3.5"/>
        <rect x="58" y="68" width="64" height="44" rx="10" fill="${tint}" fill-opacity="0.82"/>
        <path d="M62 52h56" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
      </svg>`,
    lightbar: `
      <svg viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="22" y="42" width="156" height="14" rx="7" fill="currentColor" fill-opacity="0.82"/>
        <path d="M40 56 18 108h164L160 56H40Z" fill="${tint}" fill-opacity="0.22"/>
        <rect x="86" y="28" width="28" height="16" rx="4" fill="${tint}"/>
      </svg>`,
    dac: `
      <svg viewBox="0 0 180 140" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="56" y="24" width="68" height="92" rx="14" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-width="3.5"/>
        <circle cx="90" cy="60" r="18" fill="${tint}" fill-opacity="0.85"/>
        <circle cx="90" cy="60" r="5" fill="#fff"/>
        <rect x="74" y="92" width="32" height="8" rx="4" fill="currentColor" fill-opacity="0.35"/>
      </svg>`,
    mat: `
      <svg viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="18" y="34" width="164" height="72" rx="10" fill="${tint}" fill-opacity="0.24" stroke="currentColor" stroke-width="3"/>
        <rect x="28" y="44" width="144" height="52" rx="6" stroke="currentColor" stroke-dasharray="5 5" stroke-opacity="0.45"/>
        <circle cx="144" cy="70" r="10" fill="${tint}"/>
      </svg>`,
    pouch: `
      <svg viewBox="0 0 180 140" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="34" y="36" width="112" height="72" rx="16" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-width="3.5"/>
        <path d="M34 62h112" stroke="${tint}" stroke-width="4"/>
        <rect x="78" y="55" width="24" height="14" rx="4" fill="${tint}"/>
      </svg>`,
    stand: `
      <svg viewBox="0 0 180 140" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="90" cy="112" rx="42" ry="10" fill="currentColor" fill-opacity="0.22"/>
        <path d="M90 110V58" stroke="currentColor" stroke-width="7" stroke-linecap="round"/>
        <circle cx="90" cy="48" r="24" fill="${tint}" fill-opacity="0.88" stroke="currentColor" stroke-width="3"/>
        <circle cx="90" cy="48" r="9" fill="#fff" fill-opacity="0.45"/>
      </svg>`
  };
  return icons[art] || icons.keyboard;
}

function getFilteredProducts() {
  const q = state.search.trim().toLowerCase();

  let list = PRODUCTS.filter((item) => {
    const matchesCategory = state.category === "all" || item.category === state.category;
    const matchesWishlist = !state.wishlistOnly || state.wishlist.includes(item.id);
    const matchesSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q);
    return matchesCategory && matchesWishlist && matchesSearch;
  });

  switch (state.sort) {
    case "price-asc":
      list = [...list].sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list = [...list].sort((a, b) => b.price - a.price);
      break;
    case "rating-desc":
      list = [...list].sort((a, b) => b.rating - a.rating);
      break;
    default:
      list = [...list].sort((a, b) => a.featuredRank - b.featuredRank);
  }

  return list;
}

function renderCatalog() {
  const items = getFilteredProducts();
  els.resultsCount.textContent = `${items.length} ${items.length === 1 ? "product" : "products"}`;
  els.productGrid.innerHTML = "";

  if (items.length === 0) {
    els.emptyState.classList.remove("hidden");
    return;
  }

  els.emptyState.classList.add("hidden");

  const fragment = document.createDocumentFragment();
  items.forEach((product) => {
    const isSaved = state.wishlist.includes(product.id);
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <div class="card-media" data-open-product="${product.id}">
        ${product.badge ? `<span class="card-badge ${product.badge === "Sale" ? "sale" : ""}">${product.badge}</span>` : ""}
        <button
          type="button"
          class="wishlist-btn ${isSaved ? "saved" : ""}"
          data-wishlist="${product.id}"
          aria-label="${isSaved ? "Remove from saved" : "Save item"}"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z"/>
          </svg>
        </button>
        ${getProductSvg(product.art, product.tint)}
      </div>
      <div>
        <div class="card-top-meta">
          <span>${product.category}</span>
          <span>&#9733; ${product.rating.toFixed(1)} (${product.reviews})</span>
        </div>
        <h3 class="card-title" data-open-product="${product.id}">${product.title}</h3>
        <p class="card-desc">${product.description}</p>
      </div>
      <div class="card-footer">
        <div class="price-group">
          <strong class="price">${formatMoney(product.price)}</strong>
          ${product.compareAt ? `<span class="compare-price">${formatMoney(product.compareAt)}</span>` : ""}
        </div>
        <button type="button" class="btn btn-primary btn-sm" data-quick-add="${product.id}">
          Add to Cart
        </button>
      </div>
    `;
    fragment.appendChild(card);
  });

  els.productGrid.appendChild(fragment);
}

function addToCart(productId, variant = null, quantity = 1) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const chosenVariant = variant || product.variants[0];
  const existing = state.cart.find(
    (entry) => entry.id === productId && entry.variant === chosenVariant
  );

  if (existing) {
    existing.qty += quantity;
  } else {
    state.cart.push({
      id: product.id,
      variant: chosenVariant,
      qty: quantity
    });
  }

  saveState();
  renderCart();
  showToast(`Added ${product.title} to cart`);
}

function updateCartQty(index, delta) {
  const item = state.cart[index];
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart.splice(index, 1);
  }
  saveState();
  renderCart();
}

function removeCartItem(index) {
  state.cart.splice(index, 1);
  saveState();
  renderCart();
}

function calculateTotals() {
  let subtotal = 0;
  let itemCount = 0;

  state.cart.forEach((entry) => {
    const product = PRODUCTS.find((p) => p.id === entry.id);
    if (product) {
      subtotal += product.price * entry.qty;
      itemCount += entry.qty;
    }
  });

  const promo = PROMO_CODES[state.promoCode] || null;
  let discount = 0;
  if (promo && promo.type === "percent") {
    discount = subtotal * promo.value;
  }

  const afterDiscount = Math.max(0, subtotal - discount);
  const freeShippingUnlocked =
    afterDiscount >= FREE_SHIPPING_THRESHOLD ||
    (promo && promo.type === "shipping") ||
    itemCount === 0;
  const shipping = freeShippingUnlocked ? 0 : STANDARD_SHIPPING;
  const total = afterDiscount + shipping;

  return { subtotal, discount, shipping, total, itemCount, afterDiscount, promo };
}

function renderCart() {
  const { subtotal, discount, shipping, total, itemCount, afterDiscount, promo } = calculateTotals();

  els.cartCount.textContent = String(itemCount);
  els.drawerItemCount.textContent = `(${itemCount})`;
  els.wishlistCount.textContent = String(state.wishlist.length);

  // Free shipping progress bar
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount);
  const progressPct = Math.min(100, (afterDiscount / FREE_SHIPPING_THRESHOLD) * 100);
  els.shippingProgressFill.style.width = `${progressPct}%`;
  if (promo && promo.type === "shipping") {
    els.shippingProgressText.textContent = "Free shipping unlocked via FREESHIP code!";
    els.shippingProgressFill.style.width = "100%";
  } else if (remaining === 0 && itemCount > 0) {
    els.shippingProgressText.textContent = "You unlocked free standard shipping!";
  } else {
    els.shippingProgressText.textContent = `Add ${formatMoney(remaining)} more for free shipping`;
  }

  els.cartItems.innerHTML = "";

  if (state.cart.length === 0) {
    els.cartEmpty.classList.remove("hidden");
    els.cartFooter.classList.add("hidden");
    return;
  }

  els.cartEmpty.classList.add("hidden");
  els.cartFooter.classList.remove("hidden");

  const fragment = document.createDocumentFragment();
  state.cart.forEach((entry, index) => {
    const product = PRODUCTS.find((p) => p.id === entry.id);
    if (!product) return;

    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <div class="cart-item-thumb">${getProductSvg(product.art, product.tint)}</div>
      <div>
        <div class="cart-item-head">
          <h4>${product.title}</h4>
          <strong>${formatMoney(product.price * entry.qty)}</strong>
        </div>
        <p class="cart-item-variant">${entry.variant}</p>
        <div class="cart-item-controls">
          <div class="qty-mini">
            <button type="button" data-cart-dec="${index}" aria-label="Decrease quantity">-</button>
            <span>${entry.qty}</span>
            <button type="button" data-cart-inc="${index}" aria-label="Increase quantity">+</button>
          </div>
          <button type="button" class="remove-item-btn" data-cart-remove="${index}">Remove</button>
        </div>
      </div>
    `;
    fragment.appendChild(row);
  });

  els.cartItems.appendChild(fragment);

  els.summarySubtotal.textContent = formatMoney(subtotal);
  els.summaryShipping.textContent = shipping === 0 ? "Free" : formatMoney(shipping);
  els.summaryTotal.textContent = formatMoney(total);

  if (discount > 0 && promo) {
    els.summaryDiscountRow.classList.remove("hidden");
    els.activePromoLabel.textContent = state.promoCode;
    els.summaryDiscount.textContent = `-${formatMoney(discount)}`;
  } else {
    els.summaryDiscountRow.classList.add("hidden");
  }

  if (state.promoCode && promo) {
    els.promoInput.value = state.promoCode;
    els.promoFeedback.textContent = `Active code: ${state.promoCode} (${promo.label})`;
    els.promoFeedback.className = "promo-feedback ok";
  } else {
    els.promoFeedback.className = "promo-feedback hidden";
  }
}

function openCart() {
  els.cartDrawer.classList.add("open");
  els.cartDrawer.setAttribute("aria-hidden", "false");
  els.cartBackdrop.classList.remove("hidden");
}

function closeCart() {
  els.cartDrawer.classList.remove("open");
  els.cartDrawer.setAttribute("aria-hidden", "true");
  els.cartBackdrop.classList.add("hidden");
}

function openProductModal(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  state.modalProductId = product.id;
  state.modalVariant = product.variants[0];
  state.modalQty = 1;

  els.modalVisual.innerHTML = getProductSvg(product.art, product.tint);
  els.modalCategory.textContent = product.category;
  els.modalTitle.textContent = product.title;
  els.modalRating.innerHTML = `&#9733; ${product.rating.toFixed(1)} &bull; ${product.reviews} verified reviews`;
  els.modalPrice.textContent = formatMoney(product.price);

  if (product.compareAt) {
    els.modalCompare.textContent = formatMoney(product.compareAt);
    els.modalCompare.classList.remove("hidden");
  } else {
    els.modalCompare.classList.add("hidden");
  }

  els.modalDesc.textContent = product.description;
  els.modalSpecs.innerHTML = product.specs.map((s) => `<li>${s}</li>`).join("");
  els.modalQtyValue.textContent = "1";
  renderModalVariants(product);

  els.productModal.classList.remove("hidden");
}

function renderModalVariants(product) {
  els.selectedVariantName.textContent = state.modalVariant;
  els.modalVariants.innerHTML = "";
  product.variants.forEach((variant) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `variant-pill ${variant === state.modalVariant ? "active" : ""}`;
    btn.textContent = variant;
    btn.addEventListener("click", () => {
      state.modalVariant = variant;
      renderModalVariants(product);
    });
    els.modalVariants.appendChild(btn);
  });
}

function closeModal(modalEl) {
  modalEl.classList.add("hidden");
}

function toggleWishlist(productId) {
  const idx = state.wishlist.indexOf(productId);
  if (idx >= 0) {
    state.wishlist.splice(idx, 1);
    showToast("Removed from saved items");
  } else {
    state.wishlist.push(productId);
    showToast("Saved to wishlist");
  }
  saveState();
  renderCatalog();
  renderCart();
}

function applyPromo(codeRaw) {
  const code = codeRaw.trim().toUpperCase();
  if (!code) {
    state.promoCode = "";
    saveState();
    renderCart();
    return;
  }

  if (!PROMO_CODES[code]) {
    els.promoFeedback.textContent = "Unknown code. Try KANSO15 or FREESHIP.";
    els.promoFeedback.className = "promo-feedback err";
    return;
  }

  state.promoCode = code;
  saveState();
  renderCart();
  showToast(`Applied code ${code}`);
}

function initTheme() {
  const saved = localStorage.getItem(STORAGE_KEYS.THEME) || "light";
  document.documentElement.setAttribute("data-theme", saved);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "light";
  const next = current === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem(STORAGE_KEYS.THEME, next);
}

function bindEvents() {
  els.themeToggle.addEventListener("click", toggleTheme);

  els.searchInput.addEventListener("input", () => {
    state.search = els.searchInput.value;
    els.clearSearch.classList.toggle("hidden", !state.search);
    renderCatalog();
  });

  els.clearSearch.addEventListener("click", () => {
    state.search = "";
    els.searchInput.value = "";
    els.clearSearch.classList.add("hidden");
    renderCatalog();
  });

  els.categoryTabs.addEventListener("click", (e) => {
    const tab = e.target.closest("[data-category]");
    if (!tab) return;
    state.category = tab.dataset.category;
    els.categoryTabs.querySelectorAll(".tab-pill").forEach((btn) => {
      const active = btn === tab;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    renderCatalog();
  });

  els.sortSelect.addEventListener("change", () => {
    state.sort = els.sortSelect.value;
    renderCatalog();
  });

  els.wishlistFilterBtn.addEventListener("click", () => {
    state.wishlistOnly = !state.wishlistOnly;
    els.wishlistFilterBtn.classList.toggle("active", state.wishlistOnly);
    renderCatalog();
    showToast(state.wishlistOnly ? "Showing saved items" : "Showing all products");
  });

  els.resetFiltersBtn.addEventListener("click", () => {
    state.category = "all";
    state.search = "";
    state.wishlistOnly = false;
    state.sort = "featured";
    els.searchInput.value = "";
    els.clearSearch.classList.add("hidden");
    els.sortSelect.value = "featured";
    els.wishlistFilterBtn.classList.remove("active");
    els.categoryTabs.querySelectorAll(".tab-pill").forEach((btn) => {
      const active = btn.dataset.category === "all";
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    renderCatalog();
  });

  els.productGrid.addEventListener("click", (e) => {
    const wishlistBtn = e.target.closest("[data-wishlist]");
    if (wishlistBtn) {
      e.stopPropagation();
      toggleWishlist(wishlistBtn.dataset.wishlist);
      return;
    }

    const addBtn = e.target.closest("[data-quick-add]");
    if (addBtn) {
      addToCart(addBtn.dataset.quickAdd);
      return;
    }

    const openTrigger = e.target.closest("[data-open-product]");
    if (openTrigger) {
      openProductModal(openTrigger.dataset.openProduct);
    }
  });

  els.heroAddBtn.addEventListener("click", () => {
    addToCart("kanso-tactile-75");
    openCart();
  });

  els.heroPromoBtn.addEventListener("click", () => {
    applyPromo("KANSO15");
    openCart();
  });

  els.cartToggle.addEventListener("click", openCart);
  els.closeCart.addEventListener("click", closeCart);
  els.cartBackdrop.addEventListener("click", closeCart);
  els.browseBtn.addEventListener("click", () => {
    closeCart();
    document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
  });

  els.cartItems.addEventListener("click", (e) => {
    const inc = e.target.closest("[data-cart-inc]");
    if (inc) return updateCartQty(Number(inc.dataset.cartInc), 1);

    const dec = e.target.closest("[data-cart-dec]");
    if (dec) return updateCartQty(Number(dec.dataset.cartDec), -1);

    const rem = e.target.closest("[data-cart-remove]");
    if (rem) return removeCartItem(Number(rem.dataset.cartRemove));
  });

  els.promoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    applyPromo(els.promoInput.value);
  });

  els.clearCartBtn.addEventListener("click", () => {
    state.cart = [];
    state.promoCode = "";
    saveState();
    renderCart();
    showToast("Cart cleared");
  });

  // Quick-view modal controls
  els.modalQtyMinus.addEventListener("click", () => {
    state.modalQty = Math.max(1, state.modalQty - 1);
    els.modalQtyValue.textContent = String(state.modalQty);
  });

  els.modalQtyPlus.addEventListener("click", () => {
    state.modalQty = Math.min(20, state.modalQty + 1);
    els.modalQtyValue.textContent = String(state.modalQty);
  });

  els.modalAddBtn.addEventListener("click", () => {
    if (!state.modalProductId) return;
    addToCart(state.modalProductId, state.modalVariant, state.modalQty);
    closeModal(els.productModal);
    openCart();
  });

  // Checkout flow
  els.checkoutBtn.addEventListener("click", () => {
    const { itemCount, total } = calculateTotals();
    if (itemCount === 0) return;

    els.checkoutItemsCount.textContent = `${itemCount} ${itemCount === 1 ? "item" : "items"}`;
    els.checkoutTotalLabel.textContent = formatMoney(total);
    els.checkoutFormWrap.classList.remove("hidden");
    els.checkoutSuccess.classList.add("hidden");
    closeCart();
    els.checkoutModal.classList.remove("hidden");
  });

  els.checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const orderNum = Math.floor(10000 + Math.random() * 90000);
    els.orderIdDisplay.textContent = `#KS-${orderNum}`;
    els.checkoutFormWrap.classList.add("hidden");
    els.checkoutSuccess.classList.remove("hidden");

    state.cart = [];
    state.promoCode = "";
    saveState();
    renderCart();
    els.checkoutForm.reset();
  });

  els.continueShoppingBtn.addEventListener("click", () => {
    closeModal(els.checkoutModal);
  });

  document.addEventListener("click", (e) => {
    const closeTarget = e.target.closest("[data-close-modal]");
    if (closeTarget) {
      const modal = document.getElementById(closeTarget.dataset.closeModal);
      if (modal) closeModal(modal);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeCart();
      closeModal(els.productModal);
      closeModal(els.checkoutModal);
    }
  });
}

function init() {
  initTheme();
  const featured = PRODUCTS[0];
  els.heroVisual.innerHTML = getProductSvg(featured.art, featured.tint);
  renderCatalog();
  renderCart();
  bindEvents();
}

init();
