// --- STREET SYNDICATE DEMO PRODUCTS DATABASE (CYBER / VOLT AESTHETIC) ---
const PRODUCTS = {
  1: {
    id: 1,
    title: "CYBER HEAVYWEIGHT HOODIE",
    vendor: "STREET SYNDICATE",
    price: 120.00,
    compare_at_price: null,
    image: "assets/cyber_hoodie.png",
    options: {
      size: ["S", "M", "L", "XL"],
      color: ["Black", "Acid Volt"]
    },
    description: "Heavyweight 450GSM pre-shrunk cotton fleece hoodie. Cyber-boxy fit, double-lined hood structure. Finished with high-density acid-volt reflective printing."
  },
  2: {
    id: 2,
    title: "GLITCH GRAPHIC TEE",
    vendor: "STREET SYNDICATE",
    price: 65.00,
    compare_at_price: 85.00,
    image: "assets/cyber_tee.png",
    options: {
      size: ["M", "L", "XL"],
      color: ["Washed Grey", "Volt"]
    },
    description: "Premium combed organic cotton t-shirt (240GSM). Features pixelated glitch cybernetic graphics and screen-printed decals on chest and sleeves."
  },
  3: {
    id: 3,
    title: "TACTICAL UTILITY PANTS",
    vendor: "STREET SYNDICATE",
    price: 140.00,
    compare_at_price: null,
    image: "assets/cyber_cargo.png",
    options: {
      size: ["30", "32", "34", "36"],
      color: ["Black", "Steel Grey"]
    },
    description: "Heavy ripstop tactical cargo pants. Finished with black nylon gear straps, metal D-rings, and custom adjustments at waist and ankles."
  },
  4: {
    id: 4,
    title: "METALLIC PUFFER JACKET",
    vendor: "STREET SYNDICATE",
    price: 185.00,
    compare_at_price: 220.00,
    image: "assets/cyber_jacket.png",
    options: {
      size: ["S", "M", "L", "XL"],
      color: ["Silver Metallic", "Carbon"]
    },
    description: "Highly insulated crop puffer jacket with metallic outer reflections. Features water-resistant zippers, dual hand pockets, and custom branding label tags."
  }
};

// --- CART STATE ---
let cart = JSON.parse(localStorage.getItem('streetsyndicate_cart')) || [];

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
  initCustomCursor();
  initCountdown();
  initCartDrawer();
  initQuickView();
  initSizeGuide();
  initAccordions();
  initHotspots();
  initVipLockToggle();
  initAudioPlayer();
  init3DTilt();
  initHeroParallax();
  startLiveConsoleFeed();
  updateCartUI();
  setupEventListeners();

  // New E-Commerce Features
  initAgeVerifier();
  initHeaderSearch();
  initBeforeAfterSlider();
  initPromoPopup();
  initLanguageTranslations();
  initFAQAccordions();
  initCollectionFilters();
  initProductPageFeatures();
});

// --- CUSTOM CURSOR & COORDINATE TRACKER ---
function initCustomCursor() {
  const cursorDot = document.getElementById('custom-cursor');
  const cursorRing = document.getElementById('custom-cursor-ring');
  const cursorCoord = document.getElementById('cursor-coord');
  
  if (!cursorDot || !cursorRing) return;

  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top = mouseY + 'px';
    
    if (cursorCoord) {
      cursorCoord.style.left = mouseX + 'px';
      cursorCoord.style.top = mouseY + 'px';
      cursorCoord.innerText = `X: ${mouseX} | Y: ${mouseY}`;
    }
  });

  function renderCursorRing() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    cursorRing.style.left = ringX + 'px';
    cursorRing.style.top = ringY + 'px';
    requestAnimationFrame(renderCursorRing);
  }
  renderCursorRing();

  // Hover states
  const addHoverState = (elements) => {
    elements.forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });
  };

  const updateHoverElements = () => {
    const targets = document.querySelectorAll('a, button, .swatch, .size-option-btn, .quick-size-btn, .lookbook-hotspot, [onclick]');
    addHoverState(targets);
  };
  
  updateHoverElements();
  window.refreshCursorTriggers = updateHoverElements;
}

// --- COUNTDOWN TIMER ---
function initCountdown() {
  const countdownContainer = document.getElementById('countdown');
  if (!countdownContainer) return;

  let targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + 3);
  targetDate.setHours(targetDate.getHours() + 6);

  function updateTimer() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance < 0) {
      countdownContainer.innerHTML = "DROP IS LIVE!";
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    const dVal = document.getElementById('days');
    const hVal = document.getElementById('hours');
    const mVal = document.getElementById('mins');
    const sVal = document.getElementById('secs');

    if (dVal) dVal.innerText = String(days).padStart(2, '0');
    if (hVal) hVal.innerText = String(hours).padStart(2, '0');
    if (mVal) mVal.innerText = String(minutes).padStart(2, '0');
    if (sVal) sVal.innerText = String(seconds).padStart(2, '0');
  }

  updateTimer();
  setInterval(updateTimer, 1000);
}

// --- CART DRAWER LOGIC ---
function initCartDrawer() {
  const cartIcon = document.getElementById('cart-icon');
  const cartDrawer = document.getElementById('cart-drawer');
  const cartOverlay = document.getElementById('cart-overlay');
  const cartClose = document.getElementById('cart-close');

  if (!cartDrawer) return;

  const openCart = () => {
    cartDrawer.classList.add('active');
    cartOverlay.classList.add('active');
  };

  const closeCart = () => {
    cartDrawer.classList.remove('active');
    cartOverlay.classList.remove('active');
  };

  if (cartIcon) cartIcon.addEventListener('click', openCart);
  if (cartClose) cartClose.addEventListener('click', closeCart);
  if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

  window.openCartDrawer = openCart;
  window.closeCartDrawer = closeCart;
}

// --- ADD TO CART (SHOPIFY AJAX WRAPPER) ---
function addToCart(productId, quantity = 1, size = '', color = '') {
  // If we have access to Shopify's active variant ID, add that, else fallback to standard lookup
  // In a standard liquid context, we usually pass variant IDs directly.
  // We define addShopifyVariantToCart to do this natively.
  // For demo products compatibility, if a mock ID (1, 2, 3, 4) is passed:
  let variantId = productId;
  
  // Map mock IDs to sample product URLs or variant IDs if needed, otherwise post variantId directly
  addShopifyVariantToCart(variantId, quantity);
}

function addShopifyVariantToCart(variantId, quantity = 1) {
  fetch('/cart/add.js', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      id: parseInt(variantId),
      quantity: parseInt(quantity)
    })
  })
  .then(response => response.json())
  .then(data => {
    updateShopifyCartUI();
    if (typeof window.openCartDrawer === 'function') {
      window.openCartDrawer();
    }
  })
  .catch(error => {
    console.error('Error adding variant to Shopify cart:', error);
    alert("COULD NOT SECURE ITEM: OUT OF STOCK OR ARCHIVE OFFLINE.");
  });
}
window.addShopifyVariantToCart = addShopifyVariantToCart;

// --- UPDATE CART UI (SHOPIFY AJAX STATE MAPPING) ---
function updateCartUI() {
  updateShopifyCartUI();
}

function updateShopifyCartUI() {
  const cartItemsContainer = document.getElementById('cart-items-container');
  const cartSubtotal = document.getElementById('cart-subtotal');
  const cartCountBadges = document.querySelectorAll('.cart-badge-count');
  const shippingProgressText = document.getElementById('shipping-progress-text');

  if (!cartItemsContainer) return;

  fetch('/cart.js')
  .then(res => res.json())
  .then(cartData => {
    cartItemsContainer.innerHTML = '';
    const items = cartData.items || [];
    let subtotal = cartData.total_price / 100;
    let totalCount = cartData.item_count;

    if (items.length === 0) {
      cartItemsContainer.innerHTML = `
        <div style="text-align: center; margin-top: 3rem; color: var(--color-text-muted);">
          <p style="font-size: 1.15rem; font-family: var(--font-display); font-weight: 800; margin-bottom: 0.5rem; color: var(--color-primary);">YOUR BAG IS EMPTY</p>
          <p style="font-size: 0.85rem;">Select items from the drop to fill your bag.</p>
        </div>
      `;
    } else {
      items.forEach((item, index) => {
        let itemOptions = '';
        if (item.options_with_values && item.options_with_values.length > 0) {
          itemOptions = item.options_with_values.map(opt => `${opt.name}: ${opt.value}`).join(' / ');
        } else {
          itemOptions = item.variant_title || '';
        }

        const itemHtml = `
          <div class="cart-item">
            <img src="${item.image}" alt="${item.title}" class="cart-item-image">
            <div class="cart-item-details">
              <div class="cart-item-title">${item.product_title.toUpperCase()}</div>
              <div class="cart-item-meta">${itemOptions}</div>
              <div class="cart-item-price-qty">
                <div class="cart-qty-selector">
                  <button class="cart-qty-btn decrease-qty-btn" data-variant-id="${item.variant_id}" data-qty="${item.quantity}">-</button>
                  <div class="cart-qty-input">${item.quantity}</div>
                  <button class="cart-qty-btn increase-qty-btn" data-variant-id="${item.variant_id}" data-qty="${item.quantity}">+</button>
                </div>
                <div style="font-weight: 600; font-family: var(--font-mono); font-size: 0.95rem; color: var(--color-primary);">${item.final_line_price ? '$' + (item.final_line_price/100).toFixed(2) : '$' + (item.price * item.quantity / 100).toFixed(2)}</div>
              </div>
              <div style="margin-top: 0.5rem; text-align: right;">
                <span class="cart-item-remove" data-variant-id="${item.variant_id}">REMOVE</span>
              </div>
            </div>
          </div>
        `;
        cartItemsContainer.insertAdjacentHTML('beforeend', itemHtml);
      });

      // Append notes & gift wrapping options
      const isGiftWrapped = localStorage.getItem('streetsyndicate_giftwrap') === 'true';
      const notesValue = localStorage.getItem('streetsyndicate_cartnotes') || '';

      const cartUpgradesHtml = `
        <div class="cart-notes-wrapper">
          <label class="cart-notes-label" data-translate="cart_notes">ORDER NOTES // ARCHIVE PACKAGING</label>
          <textarea class="cart-notes-textarea" id="cart-notes-input" placeholder="Enter special coordinates or order details...">${notesValue}</textarea>
          
          <label class="gift-wrap-container">
            <input type="checkbox" class="gift-wrap-checkbox" id="gift-wrap-input" ${isGiftWrapped ? 'checked' : ''}>
            <span data-translate="gift_wrap">ADD TECH-WARP GIFT PACKAGING (+$5.00)</span>
          </label>
        </div>
      `;
      cartItemsContainer.insertAdjacentHTML('beforeend', cartUpgradesHtml);

      // Attach event listeners for updates
      const giftWrapInput = document.getElementById('gift-wrap-input');
      const notesInput = document.getElementById('cart-notes-input');

      if (giftWrapInput) {
        giftWrapInput.addEventListener('change', (e) => {
          localStorage.setItem('streetsyndicate_giftwrap', e.target.checked ? 'true' : 'false');
          updateShopifyCartUI();
        });
      }

      if (notesInput) {
        notesInput.addEventListener('input', (e) => {
          localStorage.setItem('streetsyndicate_cartnotes', e.target.value);
          // Save notes in Shopify cart via AJAX
          fetch('/cart/update.js', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ note: e.target.value })
          });
        });
      }

      if (isGiftWrapped) {
        subtotal += 5.00;
      }
    }

    cartSubtotal.innerText = `$${subtotal.toFixed(2)}`;
    cartCountBadges.forEach(badge => {
      badge.innerText = totalCount;
      badge.style.display = totalCount > 0 ? 'flex' : 'none';
    });

    if (shippingProgressText) {
      const threshold = 150.00;
      if (subtotal === 0) {
        shippingProgressText.innerHTML = `Add items to unlock <strong>FREE WORLDWIDE SHIPPING</strong>`;
      } else if (subtotal >= threshold) {
        shippingProgressText.innerHTML = `<span class="text-accent" style="font-weight: 600; color: var(--color-accent);">🎉 YOU UNLOCKED FREE WORLDWIDE SHIPPING!</span>`;
      } else {
        const remaining = threshold - subtotal;
        shippingProgressText.innerHTML = `Add <span style="font-weight: 600; color: var(--color-primary);">$${remaining.toFixed(2)}</span> more to unlock <strong>FREE SHIPPING</strong>`;
      }
    }

    // Bind Quantity buttons and remove buttons
    cartItemsContainer.querySelectorAll('.cart-item-remove').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const variantId = e.target.getAttribute('data-variant-id');
        updateShopifyCartQty(variantId, 0);
      });
    });

    cartItemsContainer.querySelectorAll('.decrease-qty-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const variantId = e.target.getAttribute('data-variant-id');
        const currentQty = parseInt(e.target.getAttribute('data-qty'));
        updateShopifyCartQty(variantId, currentQty - 1);
      });
    });

    cartItemsContainer.querySelectorAll('.increase-qty-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const variantId = e.target.getAttribute('data-variant-id');
        const currentQty = parseInt(e.target.getAttribute('data-qty'));
        updateShopifyCartQty(variantId, currentQty + 1);
      });
    });

    if (window.refreshCursorTriggers) window.refreshCursorTriggers();
  })
  .catch(err => {
    console.error('Error fetching cart:', err);
  });
}

function updateShopifyCartQty(variantId, newQty) {
  fetch('/cart/change.js', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      id: variantId,
      quantity: parseInt(newQty)
    })
  })
  .then(res => res.json())
  .then(data => {
    updateShopifyCartUI();
  });
}
window.updateShopifyCartUI = updateShopifyCartUI;


// --- QUICK VIEW MODAL LOGIC ---
function initQuickView() {
  const modalOverlay = document.getElementById('quickview-modal');
  const modalClose = document.getElementById('quickview-close');

  if (!modalOverlay) return;

  modalClose.addEventListener('click', () => {
    modalOverlay.classList.remove('active');
  });

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) modalOverlay.classList.remove('active');
  });

  window.openQuickView = (productId) => {
    const product = PRODUCTS[productId];
    if (!product) return;

    const modalBody = modalOverlay.querySelector('.modal-body-content');
    if (!modalBody) return;

    modalBody.innerHTML = `
      <div class="quickview-layout">
        <div class="product-media-gallery">
          <div class="product-main-image">
            <img src="${product.image}" alt="${product.title}">
          </div>
        </div>
        <div class="product-info-panel">
          <div class="product-brand">${product.vendor}</div>
          <div class="product-title" style="font-size: 2.2rem; margin-bottom: 0.5rem; line-height: 1.1;">${product.title}</div>
          <div class="product-price-section" style="font-size: 1.4rem; margin-bottom: 1.5rem;">
            <span>$${product.price.toFixed(2)}</span>
            ${product.compare_at_price ? `<span class="compare-price" style="font-size: 1.1rem; color: var(--color-text-muted);">$${product.compare_at_price.toFixed(2)}</span>` : ''}
          </div>
          <div class="product-desc" style="font-size: 0.95rem; margin-bottom: 1.5rem; color: var(--color-text-muted);">${product.description}</div>
          
          <div class="product-option">
            <div class="product-option-title">SIZE</div>
            <div class="swatch-group" id="quickview-sizes">
              ${product.options.size.map((s, idx) => `
                <div class="swatch ${idx === 0 ? 'selected' : ''}" data-value="${s}">${s}</div>
              `).join('')}
            </div>
          </div>

          <div class="product-option">
            <div class="product-option-title">COLOR</div>
            <div class="swatch-group" id="quickview-colors">
              ${product.options.color.map((c, idx) => `
                <div class="swatch ${idx === 0 ? 'selected' : ''}" data-value="${c}">${c}</div>
              `).join('')}
            </div>
          </div>

          <button class="btn btn-primary btn-full" id="quickview-add-btn" style="margin-top: 1rem;">
            ADD TO BAG // SECURE ITEM
          </button>
        </div>
      </div>
    `;

    const sizeSwatches = modalBody.querySelectorAll('#quickview-sizes .swatch');
    const colorSwatches = modalBody.querySelectorAll('#quickview-colors .swatch');

    sizeSwatches.forEach(swatch => {
      swatch.addEventListener('click', () => {
        sizeSwatches.forEach(s => s.classList.remove('selected'));
        swatch.classList.add('selected');
      });
    });

    colorSwatches.forEach(swatch => {
      swatch.addEventListener('click', () => {
        colorSwatches.forEach(c => c.classList.remove('selected'));
        swatch.classList.add('selected');
      });
    });

    const addBtn = modalBody.querySelector('#quickview-add-btn');
    addBtn.addEventListener('click', () => {
      const selectedSize = modalBody.querySelector('#quickview-sizes .swatch.selected').getAttribute('data-value');
      const selectedColor = modalBody.querySelector('#quickview-colors .swatch.selected').getAttribute('data-value');
      addToCart(productId, 1, selectedSize, selectedColor);
      modalOverlay.classList.remove('active');
    });

    modalOverlay.classList.add('active');
    if (window.refreshCursorTriggers) window.refreshCursorTriggers();
  };
}

// --- SHOPIFY DYNAMIC QUICK VIEW MODAL LOGIC ---
window.openShopifyQuickView = (productHandle) => {
  const modalOverlay = document.getElementById('quickview-modal');
  if (!modalOverlay) return;

  const modalBody = modalOverlay.querySelector('.modal-body-content');
  if (!modalBody) return;

  // Show loading indicator
  modalBody.innerHTML = `
    <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 400px; background: #000; border: 1px solid var(--color-border); width: 100%;">
      <i class="fa-solid fa-circle-notch fa-spin" style="font-size: 2.5rem; color: var(--color-primary); margin-bottom: 1rem;"></i>
      <div style="font-family: var(--font-mono); font-size: 0.8rem; color: var(--color-text-muted);">DECRYPTING ARCHIVE SYSTEM DETAILS...</div>
    </div>
  `;
  modalOverlay.classList.add('active');

  fetch(`/products/${productHandle}.js`)
    .then(res => {
      if (!res.ok) throw new Error('Product not found');
      return res.json();
    })
    .then(product => {
      let optionsHtml = '';
      if (product.options && product.options.length > 0) {
        optionsHtml = product.options.map((opt, optIdx) => {
          if (!opt.values || opt.values.length === 0) return '';
          return `
            <div class="product-option">
              <div class="product-option-title">SELECT ${opt.name.toUpperCase()}</div>
              <div class="swatch-group" data-option-index="${optIdx}" data-option-name="${opt.name}">
                ${opt.values.map((val, valIdx) => `
                  <div class="swatch ${valIdx === 0 ? 'selected' : ''}" data-value="${val.replace(/"/g, '&quot;')}" onclick="selectShopifyQuickViewOption(this, ${optIdx})">
                    ${val}
                  </div>
                `).join('')}
              </div>
            </div>
          `;
        }).join('');
      }

      const priceFormatted = '$' + (product.price / 100).toFixed(2);
      const comparePriceFormatted = product.compare_at_price ? '$' + (product.compare_at_price / 100).toFixed(2) : '';

      modalBody.innerHTML = `
        <div class="quickview-layout">
          <div class="product-media-gallery">
            <div class="product-main-image">
              <img id="quickview-main-img" src="${product.featured_image}" alt="${product.title}">
            </div>
          </div>
          <div class="product-info-panel">
            <div class="product-brand">${product.vendor || 'STREET SYNDICATE'}</div>
            <div class="product-title" style="font-size: 2.2rem; margin-bottom: 0.5rem; line-height: 1.1;">${product.title.toUpperCase()}</div>
            <div class="product-price-section" style="font-size: 1.4rem; margin-bottom: 1.5rem;">
              <span id="quickview-price">${priceFormatted}</span>
              <span class="compare-price" id="quickview-compare-price" style="font-size: 1.1rem; color: var(--color-text-muted); ${comparePriceFormatted ? '' : 'display: none;'}">${comparePriceFormatted}</span>
            </div>
            <div class="product-desc" style="font-size: 0.95rem; margin-bottom: 1.5rem; color: var(--color-text-muted);">${product.description}</div>
            
            <div id="quickview-shopify-options">
              ${optionsHtml}
            </div>

            <input type="hidden" id="quickview-selected-variant-id" value="${product.variants[0].id}">

            <button class="btn btn-primary btn-full" id="quickview-shopify-add-btn" style="margin-top: 1.5rem;" ${product.available ? '' : 'disabled'}>
              ${product.available ? 'ADD TO BAG // SECURE ITEM' : 'SOLD OUT'}
            </button>
          </div>
        </div>
      `;

      modalBody.setAttribute('data-product-variants', JSON.stringify(product.variants));

      const addBtn = document.getElementById('quickview-shopify-add-btn');
      if (addBtn) {
        addBtn.addEventListener('click', () => {
          const variantId = document.getElementById('quickview-selected-variant-id').value;
          addShopifyVariantToCart(variantId);
          modalOverlay.classList.remove('active');
        });
      }

      if (window.refreshCursorTriggers) window.refreshCursorTriggers();
    })
    .catch(err => {
      console.error('Error fetching Shopify product details for Quick View:', err);
      modalBody.innerHTML = `
        <div style="padding: 3rem; text-align: center; color: var(--color-primary); font-family: var(--font-mono); border: 1px solid var(--color-border); width: 100%;">
          [ERROR] SECURE SYSTEM ENCOUNTERED METADATA RETRIEVAL FAILURE.<br>
          <span style="font-size: 0.8rem; color: var(--color-text-muted);">Product coordinates could not be loaded.</span>
        </div>
      `;
    });
};

window.selectShopifyQuickViewOption = (element, optionIndex) => {
  const swatchGroup = element.parentElement;
  swatchGroup.querySelectorAll('.swatch').forEach(s => s.classList.remove('selected'));
  element.classList.add('selected');

  const modalOverlay = document.getElementById('quickview-modal');
  const modalBody = modalOverlay.querySelector('.modal-body-content');
  if (!modalBody) return;

  const variantsStr = modalBody.getAttribute('data-product-variants');
  if (!variantsStr) return;
  const variants = JSON.parse(variantsStr);

  const selectedValues = [];
  modalBody.querySelectorAll('#quickview-shopify-options .swatch-group').forEach(group => {
    const selectedSwatch = group.querySelector('.swatch.selected');
    if (selectedSwatch) {
      selectedValues.push(selectedSwatch.getAttribute('data-value'));
    }
  });

  const matchedVariant = variants.find(variant => {
    return selectedValues.every((val, idx) => variant.options[idx] === val);
  });

  const priceEl = document.getElementById('quickview-price');
  const comparePriceEl = document.getElementById('quickview-compare-price');
  const addBtn = document.getElementById('quickview-shopify-add-btn');
  const variantIdInput = document.getElementById('quickview-selected-variant-id');
  const mainImg = document.getElementById('quickview-main-img');

  if (matchedVariant) {
    variantIdInput.value = matchedVariant.id;
    priceEl.innerText = '$' + (matchedVariant.price / 100).toFixed(2);
    
    if (matchedVariant.compare_at_price) {
      comparePriceEl.innerText = '$' + (matchedVariant.compare_at_price / 100).toFixed(2);
      comparePriceEl.style.display = 'inline';
    } else {
      comparePriceEl.style.display = 'none';
    }

    if (matchedVariant.featured_image && matchedVariant.featured_image.src) {
      mainImg.src = matchedVariant.featured_image.src;
    }

    if (matchedVariant.available) {
      addBtn.innerText = 'ADD TO BAG // SECURE ITEM';
      addBtn.removeAttribute('disabled');
    } else {
      addBtn.innerText = 'SOLD OUT';
      addBtn.setAttribute('disabled', 'true');
    }
  } else {
    addBtn.innerText = 'UNAVAILABLE';
    addBtn.setAttribute('disabled', 'true');
  }
};

// --- SIZE GUIDE MODAL ---
function initSizeGuide() {
  const trigger = document.getElementById('size-guide-trigger');
  const modalOverlay = document.getElementById('sizeguide-modal');
  const modalClose = document.getElementById('sizeguide-close');

  if (!modalOverlay) return;

  if (trigger) {
    trigger.addEventListener('click', () => {
      modalOverlay.classList.add('active');
    });
  }

  if (modalClose) {
    modalClose.addEventListener('click', () => {
      modalOverlay.classList.remove('active');
    });
  }

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) modalOverlay.classList.remove('active');
  });

  window.openSizeGuide = () => {
    modalOverlay.classList.add('active');
  };
}

// --- ACCORDIONS ---
function initAccordions() {
  const accordionHeaders = document.querySelectorAll('.accordion-header');
  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const isActive = item.classList.contains('active');
      
      document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('active'));
      
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

// --- IMAGE HOTSPOTS LOGIC ---
function initHotspots() {
  const hotspots = document.querySelectorAll('.lookbook-hotspot');
  
  hotspots.forEach(hotspot => {
    hotspot.addEventListener('click', (e) => {
      e.stopPropagation();
      const targetId = hotspot.getAttribute('data-target');
      const popover = document.getElementById(targetId);
      
      document.querySelectorAll('.hotspot-popover').forEach(p => {
        if (p !== popover) p.classList.remove('active');
      });
      
      if (popover) {
        popover.classList.toggle('active');
      }
    });
  });

  document.addEventListener('click', () => {
    document.querySelectorAll('.hotspot-popover').forEach(p => p.classList.remove('active'));
  });
}

// --- CONSOLE VIEW/LOCK TOGGLE ---
function initVipLockToggle() {
  const toggleBtnSite = document.getElementById('toggle-site-view');
  const toggleBtnLock = document.getElementById('toggle-lock-view');
  const lockOverlay = document.getElementById('vip-lock-overlay');
  
  if (!lockOverlay) return;

  if (toggleBtnSite && toggleBtnLock) {
    toggleBtnSite.addEventListener('click', () => {
      toggleBtnSite.classList.add('active');
      toggleBtnLock.classList.remove('active');
      lockOverlay.classList.remove('active');
    });

    toggleBtnLock.addEventListener('click', () => {
      toggleBtnLock.classList.add('active');
      toggleBtnSite.classList.remove('active');
      lockOverlay.classList.add('active');
    });
  }

  const lockForm = document.getElementById('vip-lock-form');
  if (lockForm) {
    lockForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const pin = lockForm.querySelector('input').value.trim();
      if (pin === "SAGEKEY01") {
        alert("ACCESS GRANTED // TERMINAL DECRYPTED");
        lockOverlay.classList.remove('active');
        toggleBtnSite.classList.add('active');
        toggleBtnLock.classList.remove('active');
        lockForm.reset();
      } else {
        alert("ACCESS DENIED // KEY CODE MISMATCH");
      }
    });
  }
}

// --- CYBER AUDIO SOUNDTRACK PLAYER ---
function initAudioPlayer() {
  const playBtn = document.getElementById('audio-play-btn');
  const trackStatus = document.getElementById('audio-status');
  const visualizerBars = document.querySelectorAll('.visualizer-bar');
  
  let isPlaying = false;
  
  if (!playBtn) return;
  
  // Set bars animation to pause initially
  visualizerBars.forEach(bar => {
    bar.style.animationPlayState = 'paused';
  });

  playBtn.addEventListener('click', () => {
    isPlaying = !isPlaying;
    if (isPlaying) {
      playBtn.className = 'fa-solid fa-pause audio-btn';
      if (trackStatus) trackStatus.innerText = 'STATUS: PLAYING // 128BPM';
      visualizerBars.forEach(bar => {
        bar.style.animationPlayState = 'running';
      });
    } else {
      playBtn.className = 'fa-solid fa-play audio-btn';
      if (trackStatus) trackStatus.innerText = 'STATUS: MUTED';
      visualizerBars.forEach(bar => {
        bar.style.animationPlayState = 'paused';
      });
    }
  });
}

// --- 3D TILT TILT HOVER EFFECTS ---
function init3DTilt() {
  const cards = document.querySelectorAll('.product-card');
  
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const midX = rect.width / 2;
      const midY = rect.height / 2;
      
      // Compute tilt factors (max tilt 5deg)
      const tiltX = -(y - midY) / 15;
      const tiltY = (x - midX) / 15;
      
      card.style.transform = `translateY(-8px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0) rotateX(0) rotateY(0)';
    });
  });
}

// --- GENERAL LISTENERS ---
function setupEventListeners() {
  document.querySelectorAll('.add-to-cart-direct').forEach(button => {
    button.addEventListener('click', (e) => {
      e.stopPropagation();
      const productId = parseInt(button.getAttribute('data-id'));
      addToCart(productId, 1);
    });
  });

  document.querySelectorAll('.quick-view-trigger').forEach(button => {
    button.addEventListener('click', (e) => {
      e.stopPropagation();
      const productId = parseInt(button.getAttribute('data-id'));
      window.openQuickView(productId);
    });
  });

  const newsForm = document.getElementById('news-form');
  if (newsForm) {
    newsForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsForm.querySelector('input');
      const email = input.value.trim();
      if (email) {
        alert(`ACCESS GRANTED. VIP ACCESS KEY HAS BEEN SENT TO ${email}.`);
        input.value = '';
      }
    });
  }
}

// --- HERO PARALLAX MOUSE EFFECT ---
function initHeroParallax() {
  const hero = document.querySelector('.hero-banner-full');
  if (!hero) return;
  
  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    
    // Shift background position slightly (up to 20px)
    hero.style.backgroundPosition = `calc(50% + ${x * 30}px) calc(50% + ${y * 30}px)`;
  });
  
  hero.addEventListener('mouseleave', () => {
    hero.style.backgroundPosition = '50% 50%';
  });
}

// --- HERO BACKGROUND SLIDESHOW ---
let currentHeroSlideIndex = 0;
let heroSlides = ['', '', ''];

function setHeroSlide(idx) {
  const hero = document.querySelector('.hero-banner-full');
  if (!hero) return;
  
  // Try to load dynamic slide images from HTML settings:
  const slideAttr = hero.getAttribute(`data-slide-${idx}`);
  const slideUrl = slideAttr || heroSlides[idx];
  
  currentHeroSlideIndex = idx;
  if (slideUrl) {
    hero.style.backgroundImage = `url('${slideUrl}')`;
  }
  
  const dots = document.querySelectorAll('.slideshow-dot');
  dots.forEach((dot, index) => {
    if (index === idx) dot.classList.add('active');
    else dot.classList.remove('active');
  });
}

// Auto cycle hero slideshow every 7 seconds
setInterval(() => {
  const hero = document.querySelector('.hero-banner-full');
  if (hero) {
    setHeroSlide((currentHeroSlideIndex + 1) % 3);
  }
}, 7000);

// Expose setHeroSlide globally
window.setHeroSlide = setHeroSlide;

// --- SHIBUYA SOUNDTRACK SELECTOR ---
function switchTrack(title, desc, index) {
  const playBtn = document.getElementById('audio-play-btn');
  const trackTitle = document.querySelector('.audio-track-title');
  const trackStatus = document.getElementById('audio-status');
  const visualizerBars = document.querySelectorAll('.visualizer-bar');
  
  if (trackTitle) trackTitle.innerText = title.toUpperCase();
  if (trackStatus) trackStatus.innerText = `STATUS: PLAYING // ${desc.toUpperCase()}`;
  
  const rows = document.querySelectorAll('.track-row');
  rows.forEach((row, idx) => {
    const icon = row.querySelector('.track-play-indicator');
    if (idx === index) {
      row.classList.add('active');
      if (icon) icon.className = 'fa-solid fa-volume-high track-play-indicator';
    } else {
      row.classList.remove('active');
      if (icon) icon.className = 'fa-solid fa-play track-play-indicator';
    }
  });

  if (playBtn) {
    playBtn.className = 'fa-solid fa-pause audio-btn';
    visualizerBars.forEach(bar => {
      bar.style.animationPlayState = 'running';
    });
  }
}

// --- SYSTEM TERMINAL DROP FEED TRANSACTION SIMULATOR ---
function startLiveConsoleFeed() {
  const feed = document.getElementById('live-console-feed');
  if (!feed) return;

  const mockLogs = [
    "PORTAL SECURITY ONLINE // READY FOR INCOMING CODESET",
    "DECRYPTING NEW BATCH METADATA PACKETS...",
    "CYBER HOODIE DROP SECURED BY JP_GRID // STOCK -1",
    "VIP KEY VERIFIED FOR JP_ARCHIVE_01 [ACCESS LEVEL: ALPHA]",
    "METALLIC PUFFER JACKET SIZE L RE-ROUTED FOR USER_09X4",
    "CHECKOUT MATRIX COMPLETE // SIMULATING ORDER CLEARANCE",
    "WARNING: HIGH VOLT TRAFFIC PIN FEED RATE DETECTED",
    "TACTICAL UTILITY PANTS SIZE 32 SECURED IN BAG DRAWER",
    "GLITCH GRAPHIC TEE QUANTITY RE-STABILIZED AT TOKYO CORE"
  ];

  setInterval(() => {
    const time = new Date().toLocaleTimeString();
    const isGreen = Math.random() > 0.6;
    const isBlue = Math.random() > 0.8;
    const logText = mockLogs[Math.floor(Math.random() * mockLogs.length)];
    
    let lineClass = '';
    if (isGreen) lineClass = 'green-text';
    else if (isBlue) lineClass = 'blue-text';
    
    const newLine = `<div class="feed-line ${lineClass}">[${time} JST] ${logText}</div>`;
    feed.insertAdjacentHTML('beforeend', newLine);
    
    feed.scrollTop = feed.scrollHeight;
    
    if (feed.children.length > 15) {
      feed.removeChild(feed.firstChild);
    }
  }, 4000);
}

// --- SHIBUYA GEAR SELECTOR MATRIX ---
let selectedUpperId = null;
let selectedLowerId = null;

function selectGear(type, element) {
  const stack = element.parentElement;
  stack.querySelectorAll('.gear-option-btn').forEach(btn => btn.classList.remove('active'));
  element.classList.add('active');

  const id = element.getAttribute('data-id');
  const img = element.getAttribute('data-img');
  
  if (type === 'upper') {
    selectedUpperId = id;
    document.getElementById('gear-upper-img').src = img;
  } else if (type === 'lower') {
    selectedLowerId = id;
    document.getElementById('gear-lower-img').src = img;
  }

  // Update total metrics
  const activeButtons = document.querySelectorAll('.gear-option-btn.active');
  let totalPrice = 0;
  let totalGSM = 0;

  activeButtons.forEach(btn => {
    totalPrice += parseFloat(btn.getAttribute('data-price') || 0);
    totalGSM += parseInt(btn.getAttribute('data-gsm') || 0);
  });

  const statsText = document.getElementById('gear-active-stats');
  if (statsText) {
    statsText.innerText = `TOTAL: $${totalPrice.toFixed(2)} // ${totalGSM}GSM`;
  }
}
window.selectGear = selectGear;

function addGearBundle() {
  const activeUpper = document.querySelector('.gear-option-btn.active[data-type="upper"]');
  const activeLower = document.querySelector('.gear-option-btn.active[data-type="lower"]');
  
  if (!activeUpper || !activeLower) {
    alert("PLEASE SELECT BOTH UPPER AND LOWER GEAR IN THE MATRIX.");
    return;
  }
  
  const upperVariantId = activeUpper.getAttribute('data-id');
  const lowerVariantId = activeLower.getAttribute('data-id');

  const items = [
    { id: parseInt(upperVariantId), quantity: 1 },
    { id: parseInt(lowerVariantId), quantity: 1 }
  ];
  
  fetch('/cart/add.js', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ items: items })
  })
  .then(response => response.json())
  .then(data => {
    alert("GEAR BUNDLE SECURED!\nBoth items added to your bag.");
    updateShopifyCartUI();
    openCartDrawer();
  })
  .catch(error => {
    console.error('Error adding gear bundle:', error);
    alert("COULD NOT SECURE GEAR BUNDLE: STOCK RESTRICTIONS OR SYSTEM OFFLINE.");
  });
}
window.addGearBundle = addGearBundle;

// --- CLASSIFIED ACCESS DECRYPTOR KEYPAD ---
let decryptorInput = '';

function pressKeypad(key) {
  const decryptorBox = document.getElementById('interactive-decryptor-box');
  const targetPasscode = decryptorBox ? decryptorBox.getAttribute('data-passcode') : 'SAGEKEY01';
  
  const screen = document.getElementById('decryptor-status-screen');
  if (!screen) return;

  if (key === 'CLR') {
    decryptorInput = '';
    screen.innerHTML = `[ALERT: CLASSIFIED ARCHIVES DETECTED]<br>STATUS: SYSTEM LOCKED // DATA ENCRYPTED<br>INPUT VIP ACCESS CODE PIN MATRIX TO REVEAL CLASSIFIED DROP ARCHIVE...`;
  } else if (key === 'EXEC') {
    if (decryptorInput === targetPasscode) {
      // Access Granted sequence
      screen.innerHTML = `[SUCCESS] DECRYPTING METADATA PACKETS...<br>01010100 01001111 01001011 01011001 01001111<br>STATUS: SYSTEM DECRYPTED // CLASSIFIED CONTENT GRANTED.`;
      setTimeout(() => {
        // Hide keypad, show secret product
        const keypadContainer = document.getElementById('decryptor-keypad-container');
        const secretProduct = document.getElementById('decryptor-secret-product');
        if (keypadContainer) keypadContainer.style.display = 'none';
        if (secretProduct) {
          secretProduct.style.display = 'flex';
          secretProduct.style.opacity = 0;
          setTimeout(() => secretProduct.style.opacity = 1, 50);
        }
      }, 1500);
    } else {
      // Access Denied
      screen.innerHTML = `[ALERT] SECURITY WARNING: CODE DECRYPT FAILURE!<br>STATUS: ACCESS DENIED // PORT MATRIX LOCKED.<br>PLEASE RE-ENTER PIN MATRIX.`;
      decryptorInput = '';
    }
  } else {
    // Prevent typing infinite length
    if (decryptorInput.length < 15) {
      decryptorInput += key;
      screen.innerHTML = `[ALERT: ACCESS ENTRY MODE]<br>DECRYPTING INPUT STREAM: <span style="color: var(--color-accent); font-weight:700;">${decryptorInput}</span>`;
    }
  }
}
window.pressKeypad = pressKeypad;

function addSecretProductToBag() {
  const secretProductEl = document.getElementById('decryptor-secret-product');
  if (!secretProductEl) return;
  const variantId = secretProductEl.getAttribute('data-variant-id');
  if (!variantId) {
    alert("ERROR: ACCESS ARCHIVE EMPTY // SYSTEM CRITICAL.");
    return;
  }
  addShopifyVariantToCart(variantId);
}
window.addSecretProductToBag = addSecretProductToBag;

// --- NEW E-COMMERCE FEATURES LOGIC ---

// 1. AGE VERIFIER
function initAgeVerifier() {
  const overlay = document.getElementById('age-gateway');
  if (!overlay) return;
  
  if (localStorage.getItem('streetsyndicate_age_verified') === 'true') {
    overlay.classList.add('hidden');
  } else {
    overlay.classList.remove('hidden');
  }
}

function verifyAge(adult) {
  if (adult) {
    localStorage.setItem('streetsyndicate_age_verified', 'true');
    const overlay = document.getElementById('age-gateway');
    if (overlay) overlay.classList.add('hidden');
  } else {
    alert('ACCESS DENIED: SHIBUYA NETWORKS SECURE GATES LOCKED.');
    window.location.href = 'https://www.google.com';
  }
}
window.verifyAge = verifyAge;

// 2. HEADER PREDICTIVE SEARCH (LIVE SHOPIFY SUGGESTIONS API)
function initHeaderSearch() {
  const searchToggle = document.getElementById('search-toggle-btn');
  const searchClose = document.getElementById('search-close-btn');
  const searchPanel = document.getElementById('predictive-search');
  const searchInput = document.getElementById('predictive-search-input');
  
  if (searchToggle && searchPanel) {
    searchToggle.addEventListener('click', () => {
      searchPanel.classList.toggle('active');
      if (searchPanel.classList.contains('active') && searchInput) {
        searchInput.focus();
      }
    });
  }
  
  if (searchClose && searchPanel) {
    searchClose.addEventListener('click', () => {
      searchPanel.classList.remove('active');
    });
  }
  
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      performSearch(e.target.value);
    });
  }
}

function performSearch(query) {
  const resultsDiv = document.getElementById('search-results-list');
  if (!resultsDiv) return;
  if (!query.trim()) {
    resultsDiv.innerHTML = '';
    return;
  }
  
  fetch(`/search/suggest.json?q=${encodeURIComponent(query)}&resources[type]=product`)
  .then(res => res.json())
  .then(data => {
    const products = data.resources.results.products || [];
    if (products.length === 0) {
      resultsDiv.innerHTML = `<div style="padding: 1rem; color: var(--color-text-muted); font-family: var(--font-mono); font-size: 0.85rem;">[NO MATCHES DETECTED IN ARCHIVE]</div>`;
      return;
    }
    
    resultsDiv.innerHTML = products.map(prod => `
      <div class="search-result-item" onclick="window.location.href='${prod.url}'">
        <img src="${prod.image}" class="search-result-img" alt="${prod.title}">
        <div>
          <div style="font-family: var(--font-display); font-weight: 700; color: #fff; font-size: 0.95rem;">${prod.title.toUpperCase()}</div>
          <div style="font-family: var(--font-mono); color: var(--color-primary); font-size: 0.8rem; margin-top: 0.2rem;">${prod.price_formatted || '$' + (prod.price/100).toFixed(2)}</div>
        </div>
      </div>
    `).join('');
    
    if (window.refreshCursorTriggers) window.refreshCursorTriggers();
  })
  .catch(err => {
    console.error('Predictive search error:', err);
  });
}

// 3. BEFORE/AFTER IMAGE SLIDER
function initBeforeAfterSlider() {
  const wrapper = document.querySelector('.before-after-wrapper');
  if (!wrapper) return;
  
  const sliderImgAfter = wrapper.querySelector('.slider-img-after');
  const sliderBar = wrapper.querySelector('.slider-bar');
  const sliderHandle = wrapper.querySelector('.slider-handle');
  
  let isDragging = false;
  
  const setSliderPos = (x) => {
    const rect = wrapper.getBoundingClientRect();
    let percent = ((x - rect.left) / rect.width) * 100;
    if (percent < 0) percent = 0;
    if (percent > 100) percent = 100;
    
    sliderImgAfter.style.clipPath = `polygon(0 0, ${percent}% 0, ${percent}% 100%, 0 100%)`;
    sliderBar.style.left = `${percent}%`;
    sliderHandle.style.left = `${percent}%`;
  };
  
  wrapper.addEventListener('mousedown', () => isDragging = true);
  window.addEventListener('mouseup', () => isDragging = false);
  
  wrapper.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    setSliderPos(e.clientX);
  });
  
  wrapper.addEventListener('touchstart', () => isDragging = true);
  window.addEventListener('touchend', () => isDragging = false);
  wrapper.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    setSliderPos(e.touches[0].clientX);
  });
}

// 4. PROMO POPUP BOX (5s delay)
function initPromoPopup() {
  if (localStorage.getItem('streetsyndicate_promo_closed') === 'true') return;
  
  setTimeout(() => {
    const overlay = document.getElementById('promo-popup');
    if (overlay) overlay.classList.add('active');
  }, 5000);
}

function closePromoPopup(neverAgain = false) {
  const overlay = document.getElementById('promo-popup');
  if (overlay) overlay.classList.remove('active');
  if (neverAgain) {
    localStorage.setItem('streetsyndicate_promo_closed', 'true');
  }
}
window.closePromoPopup = closePromoPopup;

// 5. LANGUAGE TRANSLATION SWITCHER
const TRANSLATIONS = {
  EN: {
    home: "HOME",
    shop_all: "SHOP ALL",
    hot_drop: "HOT DROP",
    manifesto: "MANIFESTO",
    communications: "COMMUNICATIONS",
    join_vip: "JOIN VIP ARCHIVE",
    explore: "EXPLORE RELEASES",
    add_to_bag: "ADD TO BAG // SECURE ITEM",
    search_placeholder: "TYPE SEARCH MATRIX...",
    empty_bag: "YOUR BAG IS EMPTY",
    subtotal: "SUBTOTAL",
    checkout: "CHECK OUT // CONFIRM ORDER",
    quick_add: "QUICK SIZE ADD",
    cart_notes: "ORDER NOTES // ARCHIVE PACKAGING",
    gift_wrap: "ADD TECH-WARP GIFT PACKAGING (+$5.00)",
  },
  FR: {
    home: "ACCUEIL",
    shop_all: "BOUTIQUE",
    hot_drop: "DROP CHAUD",
    manifesto: "MANIFESTE",
    communications: "COMMUNICATIONS",
    join_vip: "REJOINDRE VIP ARCHIVE",
    explore: "EXPLORER LES RELEASES",
    add_to_bag: "AJOUTER AU SAC // SÉCURISER",
    search_placeholder: "TAPER MATRICE DE RECHERCHE...",
    empty_bag: "VOTRE SAC EST VIDE",
    subtotal: "TOTAL PARTIEL",
    checkout: "PASSER COMMANDE",
    quick_add: "AJOUT RAPIDE",
    cart_notes: "NOTES DE COMMANDE // EMBALLAGE SPECIAL",
    gift_wrap: "AJOUTER UN EMBALLAGE DE CADEAU (+$5.00)",
  },
  IT: {
    home: "HOME",
    shop_all: "NEGOZIO",
    hot_drop: "DROP CALDO",
    manifesto: "MANIFESTO",
    communications: "COMUNICAZIONI",
    join_vip: "UNISCITI ALL'ARCHIVIO VIP",
    explore: "ESPLORA LE RELEASES",
    add_to_bag: "AGGIUNGI AL SACCO // SICURO",
    search_placeholder: "DIGITA MATRICE DI RICERCA...",
    empty_bag: "IL TUO SACCO È VUOTO",
    subtotal: "TOTALE PARZIALE",
    checkout: "CONFERMA ORDINE",
    quick_add: "MISURA RAPIDA",
    cart_notes: "NOTE DELL'ORDINE // CONFEZIONAMENTO",
    gift_wrap: "CONFEZIONE REGALO TECNOLOGICA (+$5.00)",
  },
  DE: {
    home: "STARTSEITE",
    shop_all: "KOLLEKTION",
    hot_drop: "HEISSER DROP",
    manifesto: "MANIFEST",
    communications: "KOMMUNIKATION",
    join_vip: "VIP-ARCHIV BEITRETEN",
    explore: "RELEASES ENTDECKEN",
    add_to_bag: "IN DEN WARENKORB",
    search_placeholder: "SUCHMATRIX EINGEBEN...",
    empty_bag: "IHR WARENKORB IST LEER",
    subtotal: "ZWISCHENSUMME",
    checkout: "BESTELLUNG ABSCHLIESSEN",
    quick_add: "SCHNELLGRÖSSE ADD",
    cart_notes: "BESTELLHINWEISE // VERPACKUNG",
    gift_wrap: "TECH-GESCHENKVERPACKUNG (+$5.00)",
  },
  ES: {
    home: "INICIO",
    shop_all: "TIENDA",
    hot_drop: "DROP CALIENTE",
    manifesto: "MANIFIESTO",
    communications: "COMUNICACIONES",
    join_vip: "UNIRSE AL ARCHIVO VIP",
    explore: "EXPLORAR RELEASES",
    add_to_bag: "AÑADIR A LA BOLSA",
    search_placeholder: "ESCRIBIR MATRIZ DE BÚSQUEDA...",
    empty_bag: "SU BOLSA ESTÁ VACÍA",
    subtotal: "SUBTOTAL",
    checkout: "CONFIRMAR PEDIDO",
    quick_add: "TALLA RÁPIDA",
    cart_notes: "NOTAS DEL PEDIDO // EMBALAJE ARCHIVO",
    gift_wrap: "AÑADIR EMBALAJE DE REGALO (+$5.00)",
  }
};

function initLanguageTranslations() {
  const currentLang = localStorage.getItem('streetsyndicate_lang') || 'EN';
  switchLanguage(currentLang);
  
  document.querySelectorAll('.language-select-dropdown').forEach(sel => {
    sel.addEventListener('change', (e) => {
      switchLanguage(e.target.value);
    });
  });
}

function switchLanguage(lang) {
  localStorage.setItem('streetsyndicate_lang', lang);
  
  document.querySelectorAll('.language-select-dropdown').forEach(sel => sel.value = lang);
  
  const elements = document.querySelectorAll('[data-translate]');
  elements.forEach(el => {
    const key = el.getAttribute('data-translate');
    if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) {
      if (el.tagName === 'INPUT' && el.getAttribute('placeholder')) {
        el.setAttribute('placeholder', TRANSLATIONS[lang][key]);
      } else {
        el.innerHTML = TRANSLATIONS[lang][key];
      }
    }
  });
}

// 6. FAQ COLLAPSIBLE ACCORDIONS
function initFAQAccordions() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach(item => {
    const header = item.querySelector('.faq-header');
    if (header) {
      header.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        items.forEach(i => i.classList.remove('active'));
        if (!isActive) {
          item.classList.add('active');
        }
      });
    }
  });
}

// 7. COLLECTION FILTERS (CLIENT-SIDE HIDE/SHOW ON SHOPIFY CARDS)
function initCollectionFilters() {
  const filterInputs = document.querySelectorAll('.filters-sidebar input[type="checkbox"]');
  const sizeSwatches = document.querySelectorAll('.filters-sidebar .swatch');
  
  if (filterInputs.length === 0 && sizeSwatches.length === 0) return;
  
  const runFilters = () => {
    const activeCategories = [];
    document.querySelectorAll('.filters-sidebar input.shopify-collection-filter-checkbox:checked').forEach(input => {
      activeCategories.push(input.value.toLowerCase());
    });

    const activeSizes = [];
    document.querySelectorAll('.filters-sidebar .swatch.selected').forEach(swatch => {
      activeSizes.push(swatch.textContent.trim().toLowerCase());
    });
    
    const showInStockOnly = document.getElementById('filter-instock') ? document.getElementById('filter-instock').checked : false;
    const showOutOfStockOnly = document.getElementById('filter-outofstock') ? document.getElementById('filter-outofstock').checked : false;
    
    const cards = document.querySelectorAll('.product-grid .product-card');
    let visibleCount = 0;
    
    cards.forEach(card => {
      const category = (card.getAttribute('data-category') || '').toLowerCase();
      // Match category
      let categoryMatch = activeCategories.length === 0 || activeCategories.includes(category);
      
      // Match size
      let sizeMatch = true;
      if (activeSizes.length > 0) {
        const cardSizesStr = card.getAttribute('data-sizes') || '';
        const cardSizes = cardSizesStr.split(',').filter(Boolean).map(s => s.trim().toLowerCase());
        sizeMatch = activeSizes.some(size => cardSizes.includes(size));
      }

      // Match stock state (Shopify sold out badges check)
      let stockMatch = true;
      const soldOutBadge = card.querySelector('.size-selector-title');
      const isSoldOut = soldOutBadge && soldOutBadge.textContent.includes('NOT AVAILABLE');
      
      if (showInStockOnly && isSoldOut) stockMatch = false;
      if (showOutOfStockOnly && !isSoldOut) stockMatch = false;
      
      if (categoryMatch && sizeMatch && stockMatch) {
        card.style.display = 'block';
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });
    
    const countEl = document.querySelector('.collection-count');
    if (countEl) {
      countEl.innerText = `SHOWING ${visibleCount} PRODUCTS`;
    }
  };
  
  filterInputs.forEach(input => {
    input.addEventListener('change', runFilters);
  });

  sizeSwatches.forEach(swatch => {
    swatch.addEventListener('click', () => {
      swatch.classList.toggle('selected');
      runFilters();
    });
  });
}

// 8. PRODUCT PAGE DETAIL FEATURES
function initProductPageFeatures() {
  const zoomWrapper = document.getElementById('product-zoom-wrapper');
  if (!zoomWrapper || zoomWrapper.dataset.zoomInitialized) return;
  
  zoomWrapper.addEventListener('mousemove', (e) => {
    const img = zoomWrapper.querySelector('img');
    if (!img) return;
    const rect = zoomWrapper.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    img.style.transformOrigin = `${x}px ${y}px`;
  });

  zoomWrapper.dataset.zoomInitialized = 'true';
}
window.initProductPageFeatures = initProductPageFeatures;

