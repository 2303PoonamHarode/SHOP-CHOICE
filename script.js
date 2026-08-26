(() => {
  "use strict";

  const MOCK_PRODUCTS = [
    {
      id: "p1",
      name: "Essential Oversized Tee",
      category: "Clothing",
      price: 35.0,
      originalPrice: null,
      rating: 4.8,
      reviewCount: 124,
      images: [
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=600&q=80",
      ],
      description:
        "Crafted from heavyweight organic cotton, this oversized tee provides a structured yet relaxed fit. Perfect for everyday layering.",
      sizes: ["S", "M", "L", "XL"],
      stock: 50,
      tags: ["essentials", "cotton", "summer", "new"],
    },
    {
      id: "p2",
      name: "Minimalist Leather Sneaker",
      category: "Footwear",
      price: 120.0,
      originalPrice: 150.0,
      rating: 4.9,
      reviewCount: 89,
      images: [
        "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=80",
      ],
      description:
        "Sleek, low-profile sneakers made from premium full-grain leather. Features a durable rubber cupsole and cushioned footbed.",
      sizes: ["US 8", "US 9", "US 10", "US 11"],
      stock: 25,
      tags: ["leather", "sale", "popular"],
    },
    {
      id: "p3",
      name: "Chronograph Steel Watch",
      category: "Accessories",
      price: 195.0,
      originalPrice: null,
      rating: 4.6,
      reviewCount: 42,
      images: [
        "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=600&q=80",
      ],
      description:
        "A precision timepiece featuring a brushed stainless steel case, matte black dial, and waterproof construction.",
      sizes: ["Standard"],
      stock: 12,
      tags: ["watch", "premium", "popular"],
    },
    {
      id: "p4",
      name: "Relaxed Denim Jacket",
      category: "Clothing",
      price: 85.0,
      originalPrice: null,
      rating: 4.5,
      reviewCount: 215,
      images: [
        "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&w=600&q=80",
      ],
      description:
        "Vintage-washed denim jacket with a relaxed silhouette. Features custom hardware and subtle distressing.",
      sizes: ["M", "L", "XL"],
      stock: 0,
      tags: ["denim", "outerwear"],
    },
    {
      id: "p5",
      name: "Canvas Tote Bag",
      category: "Accessories",
      price: 28.0,
      originalPrice: 35.0,
      rating: 4.2,
      reviewCount: 67,
      images: [
        "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80",
      ],
      description:
        "Heavyweight canvas tote with reinforced handles and an interior pocket. Perfect for daily commutes or groceries.",
      sizes: ["One Size"],
      stock: 100,
      tags: ["bag", "essentials", "sale"],
    },
    {
      id: "p6",
      name: "Tailored Wool Trousers",
      category: "Clothing",
      price: 110.0,
      originalPrice: null,
      rating: 4.7,
      reviewCount: 38,
      images: [
        "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=600&q=80",
      ],
      description:
        "Pleated wool-blend trousers cut for a straight leg. Features a half-lined interior for comfort.",
      sizes: ["30", "32", "34", "36"],
      stock: 18,
      tags: ["formal", "wool", "new"],
    },
    {
      id: "p7",
      name: "Chunky Knit Sweater",
      category: "Clothing",
      price: 95.0,
      originalPrice: null,
      rating: 4.4,
      reviewCount: 112,
      images: [
        "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=600&q=80",
      ],
      description:
        "A cozy, oversized sweater knit from a soft merino wool blend. Features a classic crew neckline and ribbed trims.",
      sizes: ["S", "M", "L"],
      stock: 40,
      tags: ["winter", "wool"],
    },
    {
      id: "p8",
      name: "Suede Chelsea Boots",
      category: "Footwear",
      price: 165.0,
      originalPrice: 195.0,
      rating: 4.8,
      reviewCount: 76,
      images: [
        "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=600&q=80",
      ],
      description:
        "Classic Chelsea silhouette crafted from water-resistant suede with elasticated side panels and a stacked heel.",
      sizes: ["US 8", "US 9", "US 10", "US 11"],
      stock: 22,
      tags: ["suede", "sale", "popular"],
    },
    {
      id: "p9",
      name: "Polarized Sunglasses",
      category: "Accessories",
      price: 65.0,
      originalPrice: null,
      rating: 4.3,
      reviewCount: 54,
      images: [
        "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80",
      ],
      description:
        "Lightweight acetate frames with polarized lenses providing 100% UV protection. Includes a hard leather case.",
      sizes: ["Standard"],
      stock: 60,
      tags: ["summer", "essentials"],
    },
    {
      id: "p10",
      name: "Linen Button-Down Shirt",
      category: "Clothing",
      price: 55.0,
      originalPrice: null,
      rating: 4.6,
      reviewCount: 143,
      images: [
        "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=600&q=80",
      ],
      description:
        "Breathable 100% linen shirt with a casual drape. Garment-washed for extra softness.",
      sizes: ["S", "M", "L", "XL"],
      stock: 30,
      tags: ["summer", "linen", "new"],
    },
    {
      id: "p11",
      name: "Leather Cardholder",
      category: "Accessories",
      price: 40.0,
      originalPrice: null,
      rating: 4.9,
      reviewCount: 201,
      images: [
        "https://images.unsplash.com/photo-1606503153255-59d8b8b82176?auto=format&fit=crop&w=600&q=80",
      ],
      description:
        "Slim cardholder made from vegetable-tanned leather. Holds up to 6 cards plus a center compartment for cash.",
      sizes: ["Standard"],
      stock: 85,
      tags: ["leather", "essentials", "popular"],
    },
    {
      id: "p12",
      name: "Running Trainers",
      category: "Footwear",
      price: 130.0,
      originalPrice: null,
      rating: 4.5,
      reviewCount: 88,
      images: [
        "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=600&q=80",
      ],
      description:
        "Engineered mesh upper for breathability paired with a responsive foam midsole for ultimate comfort during long runs.",
      sizes: ["US 8", "US 9", "US 10"],
      stock: 45,
      tags: ["sport", "active"],
    },
    {
      id: "p13",
      name: "Ribbed Beanie",
      category: "Accessories",
      price: 24.0,
      originalPrice: 30.0,
      rating: 4.7,
      reviewCount: 156,
      images: [
        "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&w=600&q=80",
      ],
      description:
        "Classic cuffed beanie knitted from a soft wool-cashmere blend to keep you warm all winter.",
      sizes: ["One Size"],
      stock: 120,
      tags: ["winter", "sale"],
    },
    {
      id: "p14",
      name: "Slim Fit Chinos",
      category: "Clothing",
      price: 68.0,
      originalPrice: null,
      rating: 4.2,
      reviewCount: 92,
      images: [
        "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=600&q=80",
      ],
      description:
        "Versatile cotton twill chinos with a hint of stretch for comfort. Cut slim through the thigh and leg.",
      sizes: ["30", "32", "34", "36"],
      stock: 55,
      tags: ["essentials"],
    },
    {
      id: "p15",
      name: "Waterproof Utility Jacket",
      category: "Clothing",
      price: 145.0,
      originalPrice: null,
      rating: 4.8,
      reviewCount: 47,
      images: [
        "https://images.unsplash.com/photo-1559551409-dadc959f76b8?auto=format&fit=crop&w=600&q=80",
      ],
      description:
        "Technical outer layer built to withstand the elements. Features taped seams, multiple utility pockets, and a packable hood.",
      sizes: ["M", "L", "XL"],
      stock: 15,
      tags: ["outerwear", "new"],
    },
  ];

  const PROMO_CODES = { CHOICE10: 0.1, FREESHIP: 0.0 };

  const Storage = {
    get: (key, fallback) => {
      try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : fallback;
      } catch (e) {
        return fallback;
      }
    },
    set: (key, value) => {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (e) {}
    },
  };

  const state = {
    products: [...MOCK_PRODUCTS],
    cart: Storage.get("choice_cart", []),
    wishlist: Storage.get("choice_wishlist", []),
    recent: Storage.get("choice_recent", []),
    searchQuery: "",
    filters: {
      categories: [],
      maxPrice: 300,
      minRating: 0,
      inStockOnly: false,
    },
    sort: "popularity",
    pagination: { page: 1, itemsPerPage: 8 },
    activePromo: null,
    modalProductId: null,
  };

  const els = {
    views: document.querySelectorAll(".view"),
    navHome: document.getElementById("nav-home"),
    navWishlist: document.getElementById("nav-wishlist"),
    navCart: document.getElementById("nav-cart"),
    header: document.getElementById("site-header"),
    mobileMenuBtn: document.getElementById("mobile-menu-btn"),
    cartBadge: document.getElementById("cart-badge"),
    wishlistBadge: document.getElementById("wishlist-badge"),
    grid: document.getElementById("product-grid"),
    productCount: document.getElementById("product-count"),
    loadMoreContainer: document.getElementById("load-more-container"),
    loadMoreBtn: document.getElementById("load-more-btn"),
    searchInput: document.getElementById("search-input"),
    filterCategories: document.getElementById("filter-categories"),
    filterPrice: document.getElementById("filter-price"),
    priceValue: document.getElementById("price-value"),
    filterRatings: document.getElementById("filter-ratings"),
    filterInstock: document.getElementById("filter-instock"),
    resetFiltersBtn: document.getElementById("reset-filters"),
    sortSelect: document.getElementById("sort-select"),
    mobileFilterBtn: document.getElementById("mobile-filter-btn"),
    sidebarFilters: document.getElementById("sidebar-filters"),
    closeFiltersBtn: document.getElementById("close-filters-btn"),
    emptySearchState: document.getElementById("empty-search-state"),
    clearSearchBtn: document.getElementById("clear-search-btn"),
    recentGrid: document.getElementById("recent-grid"),
    recentSection: document.getElementById("recently-viewed-section"),
    wishlistGrid: document.getElementById("wishlist-grid"),
    wishlistEmpty: document.getElementById("wishlist-empty"),
    goShopBtns: document.querySelectorAll(".go-shop-btn"),
    cartDrawer: document.getElementById("cart-drawer"),
    cartBackdrop: document.getElementById("cart-backdrop"),
    closeCartBtn: document.getElementById("close-cart-btn"),
    cartItemsContainer: document.getElementById("cart-items-container"),
    cartEmpty: document.getElementById("cart-empty"),
    cartFooter: document.getElementById("cart-footer"),
    cartSubtotal: document.getElementById("cart-subtotal"),
    cartTotal: document.getElementById("cart-total"),
    promoInput: document.getElementById("promo-input"),
    applyPromoBtn: document.getElementById("apply-promo-btn"),
    promoMsg: document.getElementById("promo-msg"),
    discountRow: document.getElementById("cart-discount-row"),
    discountVal: document.getElementById("cart-discount"),
    checkoutBtn: document.getElementById("checkout-btn"),
    cartContinueShopping: document.getElementById("cart-continue-shopping"),
    checkoutForm: document.getElementById("checkout-form"),
    step1: document.getElementById("checkout-step-1"),
    step2: document.getElementById("checkout-step-2"),
    btnNextStep: document.getElementById("btn-next-step"),
    btnPrevStep: document.getElementById("btn-prev-step"),
    checkoutItems: document.getElementById("checkout-items"),
    coSubtotal: document.getElementById("co-subtotal"),
    coDiscountRow: document.getElementById("co-discount-row"),
    coDiscount: document.getElementById("co-discount"),
    coTotal: document.getElementById("co-total"),
    successOrderNum: document.getElementById("success-order-num"),
    modal: document.getElementById("product-modal"),
    modalBackdrop: document.getElementById("modal-backdrop"),
    closeModalBtn: document.getElementById("close-modal-btn"),
    modalContentBody: document.getElementById("modal-content-body"),
    toastContainer: document.getElementById("toast-container"),
  };

  const formatPrice = (price) => `$${price.toFixed(2)}`;
  const getProductById = (id) => state.products.find((p) => p.id === id);
  const debounce = (func, delay) => {
    let timeoutId;
    return (...args) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => func(...args), delay);
    };
  };

  const showToast = (message) => {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-success)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg><span>${message}</span>`;
    els.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.classList.add("removing");
      toast.addEventListener("animationend", () => toast.remove());
    }, 3000);
  };

  const switchView = (viewId) => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    els.views.forEach((view) => {
      if (view.id === viewId) {
        view.classList.remove("hidden");
        view.classList.add("active");
      } else {
        view.classList.add("hidden");
        view.classList.remove("active");
      }
    });
    els.sidebarFilters.classList.remove("open");
    closeCart();
  };

  const updateBadges = () => {
    const cartCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    els.cartBadge.textContent = cartCount;
    els.cartBadge.style.display = cartCount > 0 ? "flex" : "none";
    els.wishlistBadge.textContent = state.wishlist.length;
    els.wishlistBadge.style.display =
      state.wishlist.length > 0 ? "flex" : "none";
  };

  const getFilteredProducts = () => {
    let filtered = state.products.filter((p) => {
      if (state.searchQuery) {
        const q = state.searchQuery.toLowerCase();
        if (
          !p.name.toLowerCase().includes(q) &&
          !p.category.toLowerCase().includes(q) &&
          !p.tags.some((t) => t.toLowerCase().includes(q))
        )
          return false;
      }
      if (
        state.filters.categories.length > 0 &&
        !state.filters.categories.includes(p.category)
      )
        return false;
      if (p.price > state.filters.maxPrice) return false;
      if (p.rating < state.filters.minRating) return false;
      if (state.filters.inStockOnly && p.stock === 0) return false;
      return true;
    });

    filtered.sort((a, b) => {
      switch (state.sort) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "rating":
          return b.rating - a.rating;
        case "newest":
          return b.tags.includes("new") ? 1 : -1;
        case "popularity":
        default:
          return b.reviewCount - a.reviewCount;
      }
    });
    return filtered;
  };

  const renderProductCard = (product) => {
    const isWishlisted = state.wishlist.includes(product.id);
    const badgeHTML = `<div class="product-badges">${product.tags.includes("sale") ? '<span class="badge-tag sale">Sale</span>' : ""}${product.tags.includes("new") ? '<span class="badge-tag new">New</span>' : ""}${product.stock === 0 ? '<span class="badge-tag" style="background:#555">Sold Out</span>' : ""}</div>`;
    return `
      <div class="product-card" data-id="${product.id}">
        <div class="product-image-container" onclick="window.CHOICE.openModal('${product.id}')">
          ${badgeHTML}
          <img src="${product.images[0]}" alt="${product.name}" class="product-image" loading="lazy" />
          <button class="wishlist-toggle ${isWishlisted ? "active" : ""}" aria-label="Toggle wishlist" onclick="event.stopPropagation(); window.CHOICE.toggleWishlist('${product.id}', this)">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
          </button>
        </div>
        <div class="product-info">
          <span class="product-category">${product.category}</span>
          <h3 class="product-name" onclick="window.CHOICE.openModal('${product.id}')">${product.name}</h3>
          <div class="product-price-row">
            <span class="product-price ${product.originalPrice ? "sale" : ""}">${formatPrice(product.price)}</span>
            ${product.originalPrice ? `<span class="product-original-price">${formatPrice(product.originalPrice)}</span>` : ""}
          </div>
          <div class="product-rating">
            <svg class="star-icon" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            <span>${product.rating} (${product.reviewCount})</span>
          </div>
        </div>
      </div>
    `;
  };

  const renderGrid = (simulateLoading = true) => {
    if (simulateLoading) {
      els.grid.innerHTML = Array.from({ length: 8 })
        .map(
          () =>
            `<div class="product-card skeleton-card"><div class="product-image-container skeleton"></div><div class="product-info"><div class="skeleton skeleton-text short"></div><div class="skeleton skeleton-text medium"></div><div class="skeleton skeleton-text short"></div></div></div>`,
        )
        .join("");
      els.loadMoreContainer.classList.add("hidden");
    }

    setTimeout(
      () => {
        const filtered = getFilteredProducts();
        els.productCount.textContent = `Showing ${filtered.length} result${filtered.length !== 1 ? "s" : ""}`;

        if (filtered.length === 0) {
          els.grid.innerHTML = "";
          els.emptySearchState.classList.remove("hidden");
          els.loadMoreContainer.classList.add("hidden");
          return;
        }

        els.emptySearchState.classList.add("hidden");
        const toShow = filtered.slice(
          0,
          state.pagination.page * state.pagination.itemsPerPage,
        );
        els.grid.innerHTML = toShow.map(renderProductCard).join("");

        if (toShow.length < filtered.length)
          els.loadMoreContainer.classList.remove("hidden");
        else els.loadMoreContainer.classList.add("hidden");
      },
      simulateLoading ? 400 : 0,
    );
  };

  const renderFilters = () => {
    const categories = [...new Set(state.products.map((p) => p.category))];
    els.filterCategories.innerHTML = categories
      .map(
        (cat) =>
          `<label class="checkbox-label"><input type="checkbox" value="${cat}" class="category-cb" />${cat}</label>`,
      )
      .join("");
    els.filterRatings.innerHTML =
      [4, 3, 2, 1]
        .map(
          (r) =>
            `<label class="radio-label"><input type="radio" name="rating-filter" value="${r}" />${r} Stars & Up</label>`,
        )
        .join("") +
      `<label class="radio-label"><input type="radio" name="rating-filter" value="0" checked />Any Rating</label>`;
  };

  const renderCart = () => {
    updateBadges();
    if (state.cart.length === 0) {
      els.cartItemsContainer.innerHTML = "";
      els.cartEmpty.classList.remove("hidden");
      els.cartFooter.classList.add("hidden");
      return;
    }
    els.cartEmpty.classList.add("hidden");
    els.cartFooter.classList.remove("hidden");
    let subtotal = 0;
    els.cartItemsContainer.innerHTML = state.cart
      .map((item, index) => {
        const p = getProductById(item.id);
        if (!p) return "";
        const itemTotal = p.price * item.quantity;
        subtotal += itemTotal;
        return `<div class="cart-item"><img src="${p.images[0]}" alt="${p.name}" class="cart-item-img" /><div class="cart-item-details"><div class="cart-item-header"><span class="cart-item-name">${p.name}</span><button class="icon-btn cart-item-remove" onclick="window.CHOICE.removeFromCart(${index})"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button></div><div class="cart-item-variant">Size: ${item.variant}</div><div class="cart-item-actions"><div class="quantity-stepper"><button class="qty-btn" onclick="window.CHOICE.updateCartQty(${index}, -1)">-</button><span class="qty-val">${item.quantity}</span><button class="qty-btn" onclick="window.CHOICE.updateCartQty(${index}, 1)" ${p.stock <= item.quantity ? "disabled" : ""}>+</button></div><span class="cart-item-price">${formatPrice(itemTotal)}</span></div></div></div>`;
      })
      .join("");

    let discountAmt = 0;
    if (state.activePromo) {
      discountAmt = subtotal * state.activePromo.discount;
      els.discountRow.classList.remove("hidden");
      els.discountVal.textContent = `-${formatPrice(discountAmt)}`;
    } else {
      els.discountRow.classList.add("hidden");
    }
    els.cartSubtotal.textContent = formatPrice(subtotal);
    els.cartTotal.textContent = formatPrice(subtotal - discountAmt);
  };

  const renderWishlist = () => {
    updateBadges();
    if (state.wishlist.length === 0) {
      els.wishlistGrid.innerHTML = "";
      els.wishlistEmpty.classList.remove("hidden");
    } else {
      els.wishlistEmpty.classList.add("hidden");
      els.wishlistGrid.innerHTML = state.wishlist
        .map((id) => getProductById(id))
        .filter(Boolean)
        .map(renderProductCard)
        .join("");
    }
  };

  const renderRecent = () => {
    if (state.recent.length === 0) {
      els.recentSection.classList.add("hidden");
      return;
    }
    els.recentSection.classList.remove("hidden");
    els.recentGrid.innerHTML = state.recent
      .map((id) => getProductById(id))
      .filter(Boolean)
      .map(renderProductCard)
      .join("");
  };

  const toggleCart = (forceOpen = false) => {
    const isOpen = els.cartDrawer.classList.contains("open");
    if (isOpen && !forceOpen) closeCart();
    else {
      els.cartDrawer.classList.add("open");
      els.cartBackdrop.classList.remove("hidden");
      renderCart();
    }
  };
  const closeCart = () => {
    els.cartDrawer.classList.remove("open");
    els.cartBackdrop.classList.add("hidden");
  };

  const openModal = (id) => {
    const p = getProductById(id);
    if (!p) return;
    state.recent = [id, ...state.recent.filter((rid) => rid !== id)].slice(
      0,
      5,
    );
    Storage.set("choice_recent", state.recent);
    state.modalProductId = id;

    const thumbsHTML =
      p.images.length > 1
        ? `<div class="modal-thumbs">${p.images.map((img, i) => `<img src="${img}" class="thumb-img ${i === 0 ? "active" : ""}" onclick="window.CHOICE.setModalImage(this, '${img}')" />`).join("")}</div>`
        : "";
    const sizesHTML = p.sizes
      .map(
        (s, i) =>
          `<button class="variant-btn ${i === 0 ? "active" : ""}" onclick="window.CHOICE.selectVariant(this)">${s}</button>`,
      )
      .join("");

    els.modalContentBody.innerHTML = `
      <div class="modal-content-split">
        <div class="modal-gallery"><div class="modal-main-img-container"><img src="${p.images[0]}" id="modal-main-img" class="modal-main-img" alt="${p.name}" /></div>${thumbsHTML}</div>
        <div class="modal-details">
          <div class="modal-category">${p.category}</div><h2 class="modal-title">${p.name}</h2>
          <div class="modal-price-row"><span class="product-price ${p.originalPrice ? "sale" : ""}">${formatPrice(p.price)}</span>${p.originalPrice ? `<span class="product-original-price">${formatPrice(p.originalPrice)}</span>` : ""}</div>
          <p class="modal-desc">${p.description}</p>
          <div class="variant-selector"><div class="variant-title">Select Size</div><div class="variant-options" id="modal-variants">${sizesHTML}</div></div>
          <div class="modal-actions">
            ${p.stock > 0 ? `<div class="quantity-stepper"><button class="qty-btn" onclick="window.CHOICE.setModalQty(-1)">-</button><span class="qty-val" id="modal-qty">1</span><button class="qty-btn" onclick="window.CHOICE.setModalQty(1)">+</button></div><button class="btn btn-primary" onclick="window.CHOICE.addToCartFromModal()">Add to Cart</button>` : `<button class="btn btn-primary" disabled>Out of Stock</button>`}
          </div>
        </div>
      </div>
    `;
    els.modal.classList.add("open");
    els.modalBackdrop.classList.remove("hidden");
    els.closeModalBtn.focus();
  };
  const closeModal = () => {
    els.modal.classList.remove("open");
    els.modalBackdrop.classList.add("hidden");
    state.modalProductId = null;
    renderRecent();
  };

  const initCheckout = () => {
    if (state.cart.length === 0) {
      showToast("Your cart is empty");
      return;
    }
    let subtotal = 0;
    els.checkoutItems.innerHTML = state.cart
      .map((item) => {
        const p = getProductById(item.id);
        const itemTotal = p.price * item.quantity;
        subtotal += itemTotal;
        return `<div class="summary-row"><span>${item.quantity}x ${p.name} (${item.variant})</span><span>${formatPrice(itemTotal)}</span></div>`;
      })
      .join("");
    let discountAmt = 0;
    if (state.activePromo) {
      discountAmt = subtotal * state.activePromo.discount;
      els.coDiscountRow.classList.remove("hidden");
      els.coDiscount.textContent = `-${formatPrice(discountAmt)}`;
    } else {
      els.coDiscountRow.classList.add("hidden");
    }
    els.coSubtotal.textContent = formatPrice(subtotal);
    els.coTotal.textContent = formatPrice(subtotal - discountAmt);
    els.checkoutForm.reset();
    els.step1.classList.remove("hidden");
    els.step2.classList.add("hidden");
    switchView("view-checkout");
  };

  const handleCheckoutFormSubmit = (e) => {
    e.preventDefault();
    const inputs = els.step2.querySelectorAll("input[required]");
    let isValid = true;
    inputs.forEach((input) => {
      if (!input.checkValidity()) {
        isValid = false;
        input.classList.add("invalid");
      } else {
        input.classList.remove("invalid");
      }
    });
    if (isValid) {
      els.successOrderNum.textContent = `#ORD-${Math.floor(100000 + Math.random() * 900000)}`;
      state.cart = [];
      Storage.set("choice_cart", state.cart);
      updateBadges();
      switchView("view-success");
    }
  };

  window.CHOICE = {
    openModal,
    toggleWishlist: (id, btnEl) => {
      const idx = state.wishlist.indexOf(id);
      if (idx > -1) {
        state.wishlist.splice(idx, 1);
        btnEl.classList.remove("active");
        showToast("Removed from wishlist");
      } else {
        state.wishlist.push(id);
        btnEl.classList.add("active");
        showToast("Added to wishlist");
      }
      Storage.set("choice_wishlist", state.wishlist);
      updateBadges();
      if (document.getElementById("view-wishlist").classList.contains("active"))
        renderWishlist();
    },
    setModalImage: (thumbEl, src) => {
      document.getElementById("modal-main-img").src = src;
      document
        .querySelectorAll(".thumb-img")
        .forEach((el) => el.classList.remove("active"));
      thumbEl.classList.add("active");
    },
    selectVariant: (btnEl) => {
      document
        .querySelectorAll(".variant-btn")
        .forEach((el) => el.classList.remove("active"));
      btnEl.classList.add("active");
    },
    setModalQty: (delta) => {
      const el = document.getElementById("modal-qty");
      let val = parseInt(el.textContent) + delta;
      const p = getProductById(state.modalProductId);
      if (val < 1) val = 1;
      if (val > p.stock) val = p.stock;
      el.textContent = val;
    },
    addToCartFromModal: () => {
      const id = state.modalProductId;
      const variant =
        document.querySelector(".variant-btn.active")?.textContent ||
        "Standard";
      const qty = parseInt(document.getElementById("modal-qty").textContent);
      const p = getProductById(id);
      const existing = state.cart.find(
        (i) => i.id === id && i.variant === variant,
      );
      if (existing) {
        if (existing.quantity + qty > p.stock) {
          showToast("Cannot add more than available stock.");
          return;
        }
        existing.quantity += qty;
      } else {
        state.cart.push({ id, variant, quantity: qty });
      }
      Storage.set("choice_cart", state.cart);
      closeModal();
      toggleCart(true);
      showToast("Added to cart");
    },
    removeFromCart: (index) => {
      state.cart.splice(index, 1);
      Storage.set("choice_cart", state.cart);
      renderCart();
    },
    updateCartQty: (index, delta) => {
      const item = state.cart[index];
      const p = getProductById(item.id);
      item.quantity += delta;
      if (item.quantity < 1) item.quantity = 1;
      if (item.quantity > p.stock) item.quantity = p.stock;
      Storage.set("choice_cart", state.cart);
      renderCart();
    },
  };

  const setupEventListeners = () => {
    els.navHome.addEventListener("click", (e) => {
      e.preventDefault();
      switchView("view-home");
    });
    els.navWishlist.addEventListener("click", () => {
      switchView("view-wishlist");
      renderWishlist();
    });
    els.navCart.addEventListener("click", () => toggleCart());
    els.mobileMenuBtn.addEventListener("click", () =>
      els.sidebarFilters.classList.toggle("open"),
    );
    els.mobileFilterBtn.addEventListener("click", () =>
      els.sidebarFilters.classList.add("open"),
    );
    els.closeFiltersBtn.addEventListener("click", () =>
      els.sidebarFilters.classList.remove("open"),
    );
    window.addEventListener("scroll", () => {
      if (window.scrollY > 50) els.header.classList.add("scrolled");
      else els.header.classList.remove("scrolled");
    });

    els.searchInput.addEventListener(
      "input",
      debounce((e) => {
        state.searchQuery = e.target.value;
        state.pagination.page = 1;
        renderGrid();
      }, 300),
    );
    els.clearSearchBtn.addEventListener("click", () => {
      els.searchInput.value = "";
      state.searchQuery = "";
      els.resetFiltersBtn.click();
    });

    els.filterCategories.addEventListener("change", (e) => {
      if (e.target.classList.contains("category-cb")) {
        const val = e.target.value;
        if (e.target.checked) state.filters.categories.push(val);
        else
          state.filters.categories = state.filters.categories.filter(
            (c) => c !== val,
          );
        state.pagination.page = 1;
        renderGrid();
      }
    });
    els.filterPrice.addEventListener("input", (e) => {
      els.priceValue.textContent = e.target.value;
    });
    els.filterPrice.addEventListener("change", (e) => {
      state.filters.maxPrice = parseInt(e.target.value);
      state.pagination.page = 1;
      renderGrid();
    });
    els.filterRatings.addEventListener("change", (e) => {
      if (e.target.name === "rating-filter") {
        state.filters.minRating = parseInt(e.target.value);
        state.pagination.page = 1;
        renderGrid();
      }
    });
    els.filterInstock.addEventListener("change", (e) => {
      state.filters.inStockOnly = e.target.checked;
      state.pagination.page = 1;
      renderGrid();
    });
    els.sortSelect.addEventListener("change", (e) => {
      state.sort = e.target.value;
      state.pagination.page = 1;
      renderGrid(false);
    });

    els.resetFiltersBtn.addEventListener("click", () => {
      state.filters = {
        categories: [],
        maxPrice: 300,
        minRating: 0,
        inStockOnly: false,
      };
      state.searchQuery = "";
      els.searchInput.value = "";
      els.filterPrice.value = 300;
      els.priceValue.textContent = "300";
      els.filterInstock.checked = false;
      document
        .querySelectorAll(".category-cb")
        .forEach((cb) => (cb.checked = false));
      document.querySelector('input[name="rating-filter"][value="0"]').checked =
        true;
      state.pagination.page = 1;
      renderGrid();
    });

    els.loadMoreBtn.addEventListener("click", () => {
      state.pagination.page++;
      renderGrid(false);
    });
    els.closeCartBtn.addEventListener("click", closeCart);
    els.cartBackdrop.addEventListener("click", closeCart);
    els.closeModalBtn.addEventListener("click", closeModal);
    els.modalBackdrop.addEventListener("click", closeModal);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (els.modal.classList.contains("open")) closeModal();
        if (els.cartDrawer.classList.contains("open")) closeCart();
      }
    });

    els.goShopBtns.forEach((btn) =>
      btn.addEventListener("click", () => switchView("view-home")),
    );
    els.cartContinueShopping.addEventListener("click", () => {
      closeCart();
      switchView("view-home");
    });

    els.applyPromoBtn.addEventListener("click", () => {
      const code = els.promoInput.value.trim().toUpperCase();
      if (PROMO_CODES[code] !== undefined) {
        state.activePromo = { code, discount: PROMO_CODES[code] };
        els.promoMsg.textContent = `Promo applied! (${code})`;
        els.promoMsg.className = "promo-msg success";
      } else {
        state.activePromo = null;
        els.promoMsg.textContent = "Invalid promo code.";
        els.promoMsg.className = "promo-msg error";
      }
      renderCart();
    });

    els.checkoutBtn.addEventListener("click", () => {
      closeCart();
      initCheckout();
    });
    els.btnNextStep.addEventListener("click", () => {
      const inputs = els.step1.querySelectorAll("input[required]");
      let isValid = true;
      inputs.forEach((input) => {
        if (!input.checkValidity()) {
          isValid = false;
          input.classList.add("invalid");
        } else {
          input.classList.remove("invalid");
        }
      });
      if (isValid) {
        els.step1.classList.add("hidden");
        els.step2.classList.remove("hidden");
      }
    });
    els.btnPrevStep.addEventListener("click", () => {
      els.step2.classList.add("hidden");
      els.step1.classList.remove("hidden");
    });

    els.checkoutForm.addEventListener("input", (e) => {
      if (e.target.classList.contains("invalid") && e.target.checkValidity())
        e.target.classList.remove("invalid");
      if (e.target.id === "co-card") {
        let v = e.target.value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
        let parts = [];
        for (let i = 0; i < v.length; i += 4) parts.push(v.substring(i, i + 4));
        if (parts.length) e.target.value = parts.join(" ");
      }
      if (e.target.id === "co-exp") {
        let v = e.target.value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
        if (v.length > 2) v = v.substring(0, 2) + "/" + v.substring(2, 4);
        e.target.value = v;
      }
    });
    els.checkoutForm.addEventListener("submit", handleCheckoutFormSubmit);
  };

  document.addEventListener("DOMContentLoaded", () => {
    renderFilters();
    renderGrid();
    renderRecent();
    updateBadges();
    setupEventListeners();
  });
})();
