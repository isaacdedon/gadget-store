// =============================================
// DEDONIC GADGETS — PRODUCT CATALOGUE
// Images mapped from uploaded files
// =============================================
const PRODUCTS = [
  // ---- PHONES ----
  {
    id: 1, name: "iPhone 15 Pro Max", category: "phones", brand: "Apple",
    price: 7200000, oldPrice: 8500000,
    rating: 4.9, reviews: 128,
    badge: "HOT", inStock: true,
    image: "images/Item 4.jpg",
    desc: "6.7-inch Super Retina XDR, A17 Pro chip, 48MP camera, Titanium design.",
    specs: ["A17 Pro Chip", "48MP Camera", "Titanium Build", "USB-C", "5G Ready"]
  },
  {
    id: 2, name: "Samsung Galaxy S25 FE", category: "phones", brand: "Samsung",
    price: 3200000, oldPrice: 3800000,
    rating: 4.7, reviews: 94,
    badge: "NEW", inStock: true,
    image: "images/Fitem 1.jpg",
    desc: "6.7-inch FHD+ AMOLED, Exynos 2500, triple camera setup, sleek navy design.",
    specs: ["Exynos 2500", "50MP Camera", "8GB RAM", "4900mAh Battery", "5G"]
  },
  {
    id: 3, name: "Samsung Galaxy S26 Ultra", category: "phones", brand: "Samsung",
    price: 7800000, oldPrice: null,
    rating: 4.9, reviews: 61,
    badge: "NEW", inStock: true,
    image: "images/Item 2.jpg",
    desc: "6.9-inch QHD+ Dynamic AMOLED, Galaxy AI, 200MP camera, built-in S Pen.",
    specs: ["200MP Camera", "S Pen Included", "Galaxy AI", "5000mAh", "5G"]
  },
  {
    id: 4, name: "Google Pixel 11 Pro", category: "phones", brand: "Google",
    price: 4200000, oldPrice: 4800000,
    rating: 4.8, reviews: 43,
    badge: "NEW", inStock: true,
    image: "images/Item 3.jpg",
    desc: "Best AI phone. Tensor G5 chip, pro-level camera system, all-day battery.",
    specs: ["Tensor G5 Chip", "50MP Pro Camera", "AI Features", "7yr Updates", "5G"]
  },
  {
    id: 5, name: "Tecno Spark 20", category: "phones", brand: "Tecno",
    price: 850000, oldPrice: 1000000,
    rating: 4.3, reviews: 56,
    badge: "SALE", inStock: true,
    image: "images/Item 5.jpg",
    desc: "6.78-inch FHD+ display, 50MP AI camera, 5000mAh battery. Great value in Uganda.",
    specs: ["50MP Camera", "5000mAh Battery", "8GB RAM", "128GB Storage", "NFC"]
  },

  // ---- LAPTOPS ----
  {
    id: 6, name: "MacBook Pro 14\"", category: "laptops", brand: "Apple",
    price: 12500000, oldPrice: null,
    rating: 4.9, reviews: 73,
    badge: "HOT", inStock: true,
    image: "images/MacBook Pro.jpg",
    desc: "Apple M3 Pro chip, 14-inch Liquid Retina XDR, up to 22hr battery life.",
    specs: ["Apple M3 Pro", "16GB RAM", "512GB SSD", "22hr Battery", "MiniLED XDR"]
  },
  {
    id: 7, name: "MacBook Pro 16\"", category: "laptops", brand: "Apple",
    price: 15800000, oldPrice: null,
    rating: 4.9, reviews: 38,
    badge: "HOT", inStock: true,
    image: "images/Item 23.jpg",
    desc: "M3 Max chip powerhouse, 16-inch Liquid Retina XDR display, 128GB RAM option.",
    specs: ["Apple M3 Max", "36GB RAM", "1TB SSD", "22hr Battery", "HDMI 2.1"]
  },
  {
    id: 8, name: "Dell Inspiron 15", category: "laptops", brand: "Dell",
    price: 2800000, oldPrice: 3200000,
    rating: 4.5, reviews: 61,
    badge: "SALE", inStock: true,
    image: "images/Item 6.jpg",
    desc: "15.6-inch FHD IPS, Intel Core i5, slim aluminium chassis, Windows 11.",
    specs: ["Core i5-12th Gen", "8GB RAM", "512GB SSD", "Full HD IPS", "Windows 11"]
  },
  {
    id: 9, name: "HP ProBook 440 G11", category: "laptops", brand: "HP",
    price: 3100000, oldPrice: 3600000,
    rating: 4.6, reviews: 47,
    badge: "SALE", inStock: true,
    image: "images/Item 7.jpg",
    desc: "14-inch business laptop, Intel Core Ultra, MIL-STD-810H tested durability.",
    specs: ["Core Ultra 5", "16GB RAM", "512GB SSD", "Intel Arc GPU", "14hr Battery"]
  },
  {
    id: 10, name: "HP ProBook 14\" Open", category: "laptops", brand: "HP",
    price: 2950000, oldPrice: null,
    rating: 4.4, reviews: 29,
    badge: "NEW", inStock: true,
    image: "images/Item 8.jpg",
    desc: "Slim 14-inch HP ProBook with Windows 11, Intel Core i5, fingerprint reader.",
    specs: ["Core i5", "8GB RAM", "256GB SSD", "Windows 11", "Fingerprint"]
  },
  {
    id: 11, name: "Generic Windows Laptop 15\"", category: "laptops", brand: "Other",
    price: 1200000, oldPrice: 1500000,
    rating: 4.0, reviews: 22,
    badge: "SALE", inStock: true,
    image: "images/item 9.jpg",
    desc: "Budget-friendly 15.6-inch Windows 11 laptop, great for students and home use.",
    specs: ["Intel N95", "8GB RAM", "256GB SSD", "Full HD", "Windows 11"]
  },

  // ---- AUDIO ----
  {
    id: 12, name: "Beats Studio3 Wireless", category: "audio", brand: "Beats",
    price: 980000, oldPrice: 1200000,
    rating: 4.6, reviews: 189,
    badge: "SALE", inStock: true,
    image: "images/Item 13.jpg",
    desc: "Pure ANC, 22-hour battery, Apple W1 chip for seamless pairing, premium sound.",
    specs: ["Pure ANC", "22hr Battery", "Apple W1 Chip", "Fast Fuel", "Foldable"]
  },
  {
    id: 13, name: "Apple AirPods Max (Silver)", category: "audio", brand: "Apple",
    price: 2800000, oldPrice: 3200000,
    rating: 4.8, reviews: 142,
    badge: "HOT", inStock: true,
    image: "images/item 14.jpg",
    desc: "Premium over-ear headphones, ANC, Spatial Audio, Transparency mode, USB-C.",
    specs: ["Active ANC", "Spatial Audio", "Transparency Mode", "USB-C", "29hr Battery"]
  },
  {
    id: 14, name: "Apple AirPods Max (Space Grey)", category: "audio", brand: "Apple",
    price: 2800000, oldPrice: null,
    rating: 4.8, reviews: 98,
    badge: "NEW", inStock: true,
    image: "images/Apple AirPods Max - Space Grey.jpg",
    desc: "Space Grey over-ear AirPods Max with ANC, Spatial Audio and all-day comfort.",
    specs: ["Active ANC", "Spatial Audio", "Transparency Mode", "USB-C", "29hr Battery"]
  },
  {
    id: 15, name: "Sony Premium Headphones", category: "audio", brand: "Sony",
    price: 750000, oldPrice: 900000,
    rating: 4.5, reviews: 67,
    badge: "SALE", inStock: true,
    image: "images/Item 15.jpg",
    desc: "Deep bass wireless headphones with ANC, 30-hour battery, foldable design.",
    specs: ["ANC", "30hr Battery", "Bluetooth 5.2", "Foldable", "Hi-Res Audio"]
  },
  {
    id: 16, name: "Wireless Earbuds Pro", category: "audio", brand: "Other",
    price: 120000, oldPrice: 160000,
    rating: 4.2, reviews: 83,
    badge: "SALE", inStock: true,
    image: "images/Item 12.jpg",
    desc: "TWS earbuds with LED display case, ANC, 30hr total battery, IPX5 water resistant.",
    specs: ["ANC", "LED Case Display", "30hr Total", "IPX5", "Bluetooth 5.3"]
  },

  // ---- WEARABLES ----
  {
    id: 17, name: "Smart Watch Pro", category: "wearables", brand: "Other",
    price: 180000, oldPrice: 220000,
    rating: 4.3, reviews: 94,
    badge: "SALE", inStock: true,
    image: "images/item 10.jpg",
    desc: "1.8-inch HD display, health monitoring, SOS calling, app ecosystem.",
    specs: ["1.8\" HD Screen", "Heart Rate", "SpO2 Sensor", "SOS Call", "IP68"]
  },
  {
    id: 18, name: "Redmi Watch 3", category: "wearables", brand: "Xiaomi",
    price: 280000, oldPrice: 350000,
    rating: 4.5, reviews: 51,
    badge: "SALE", inStock: true,
    image: "images/Item 11.jpg",
    desc: "1.75-inch AMOLED, GPS, 12-day battery, blood oxygen, sleep tracking.",
    specs: ["AMOLED Display", "Built-in GPS", "12-day Battery", "SpO2", "5ATM Water"]
  },

  // ---- ACCESSORIES ----
  {
    id: 19, name: "HP USB Wired Mouse", category: "accessories", brand: "HP",
    price: 45000, oldPrice: 60000,
    rating: 4.2, reviews: 234,
    badge: "SALE", inStock: true,
    image: "images/Item 16.jpg",
    desc: "Plug-and-play USB optical mouse, 1200 DPI, ergonomic design, works on any surface.",
    specs: ["1200 DPI", "USB Plug-and-play", "Ergonomic", "1.5m Cable", "Silent Click"]
  },
  {
    id: 20, name: "Wireless Mouse Slim", category: "accessories", brand: "Other",
    price: 65000, oldPrice: 85000,
    rating: 4.4, reviews: 112,
    badge: "SALE", inStock: true,
    image: "images/Item 18.jpg",
    desc: "Ultra-thin wireless mouse, 2.4G receiver, 1600 DPI, available in silver & black.",
    specs: ["2.4G Wireless", "1600 DPI", "Ultra Slim", "Long Battery", "Dual Colors"]
  },
  {
    id: 21, name: "Anker Power Bank 10000mAh", category: "accessories", brand: "Anker",
    price: 220000, oldPrice: 280000,
    rating: 4.7, reviews: 178,
    badge: "HOT", inStock: true,
    image: "images/Item 19",
    desc: "Built-in USB-C cable, 10000mAh, digital display, PowerIQ fast charging.",
    specs: ["10000mAh", "Built-in Cable", "Digital Display", "PowerIQ", "USB-C + USB-A"]
  },
  {
    id: 22, name: "MagSafe Wireless Power Bank", category: "accessories", brand: "Other",
    price: 95000, oldPrice: 120000,
    rating: 4.3, reviews: 89,
    badge: "NEW", inStock: true,
    image: "images/item 20.jpg",
    desc: "5000mAh MagSafe-compatible wireless power bank, snaps to your iPhone magnetically.",
    specs: ["5000mAh", "MagSafe Compat.", "Wireless Charge", "USB-C", "Slim Design"]
  },
  {
    id: 23, name: "USB-C Charger + Cable (Apple)", category: "accessories", brand: "Apple",
    price: 85000, oldPrice: null,
    rating: 4.6, reviews: 145,
    badge: null, inStock: true,
    image: "images/Item 22.jpg",
    desc: "20W USB-C power adapter with 2m braided USB-C to USB-C cable for iPhone & iPad.",
    specs: ["20W Fast Charge", "2m Braided Cable", "USB-C", "iPhone & iPad", "Compact Plug"]
  },
  {
    id: 24, name: "Raypow 65W GaN Charger", category: "accessories", brand: "Raypow",
    price: 110000, oldPrice: 140000,
    rating: 4.5, reviews: 76,
    badge: "SALE", inStock: true,
    image: "images/Item 24.jpg",
    desc: "3-port GaN charger (65W+35W+20W), charges laptop + phone + tablet simultaneously.",
    specs: ["65W Total", "3 Ports", "GaN Tech", "Foldable Plug", "USB-C Cable Included"]
  }
];

// Format price in UGX
function formatPrice(price) {
  return "UGX " + price.toLocaleString('en-UG');
}

// Generate star rating HTML
function getStars(rating) {
  let stars = '';
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  for (let i = 0; i < full; i++) stars += '<i class="fas fa-star"></i>';
  if (half) stars += '<i class="fas fa-star-half-alt"></i>';
  while (stars.split('fa-star').length - 1 + (half ? 0 : 0) < 5) stars += '<i class="far fa-star"></i>';
  return stars;
}

// Build product card HTML
function buildProductCard(p) {
  const discount = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
  const imgHtml = p.image
    ? `<img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='block'"/>
       <span class="product-emoji" style="display:none">${p.emoji || '📦'}</span>`
    : `<span class="product-emoji">${p.emoji || '📦'}</span>`;
  return `
    <div class="product-card" data-id="${p.id}" data-category="${p.category}" data-brand="${p.brand}" data-price="${p.price}" data-rating="${p.rating}">
      <div class="product-image">
        ${imgHtml}
        ${p.badge ? `<div class="product-badge badge-${p.badge.toLowerCase()}">${p.badge}</div>` : ''}
        ${discount ? `<div class="product-discount">-${discount}%</div>` : ''}
        <div class="product-actions">
          <button class="pact-btn" onclick="quickView(${p.id})" title="Quick View"><i class="fas fa-eye"></i></button>
          <button class="pact-btn" onclick="toggleWishlist(${p.id}, this)" title="Wishlist"><i class="far fa-heart"></i></button>
        </div>
      </div>
      <div class="product-info">
        <div class="product-category">${p.category}</div>
        <h3 class="product-name">${p.name}</h3>
        <div class="product-rating">
          <div class="stars-small">${getStars(p.rating)}</div>
          <span>(${p.reviews})</span>
        </div>
        <div class="product-price-row">
          <span class="product-price">${formatPrice(p.price)}</span>
          ${p.oldPrice ? `<span class="product-old-price">${formatPrice(p.oldPrice)}</span>` : ''}
        </div>
        <button class="add-to-cart-btn" onclick="addToCart(${p.id})">
          <i class="fas fa-cart-plus"></i> Add to Cart
        </button>
      </div>
    </div>
  `;
}

// CART FUNCTIONS
function getCart() {
  return JSON.parse(localStorage.getItem('dedicGadgetsCart') || '[]');
}
function saveCart(cart) {
  localStorage.setItem('dedicGadgetsCart', JSON.stringify(cart));
  updateCartCount();
}
function updateCartCount() {
  const cart = getCart();
  const total = cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll('#cartCount').forEach(el => el.textContent = total);
}
function addToCart(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;
  const cart = getCart();
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, emoji: product.emoji, qty: 1 });
  }
  saveCart(cart);
  showCartToast(product.name);
}
function showCartToast(name) {
  const toast = document.createElement('div');
  toast.className = 'cart-toast';
  toast.innerHTML = `<i class="fas fa-check-circle"></i> <strong>${name}</strong> added to cart!`;
  document.body.appendChild(toast);
  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 400); }, 2800);
}
function toggleWishlist(id, btn) {
  btn.querySelector('i').classList.toggle('far');
  btn.querySelector('i').classList.toggle('fas');
  btn.classList.toggle('wishlisted');
}

// QUICK VIEW MODAL
function quickView(id) {
  const p = PRODUCTS.find(p => p.id === id);
  if (!p) return;
  const existing = document.getElementById('quickViewModal');
  if (existing) existing.remove();
  const modal = document.createElement('div');
  modal.id = 'quickViewModal';
  modal.className = 'quick-view-modal';
  modal.innerHTML = `
    <div class="qv-overlay" onclick="closeQuickView()"></div>
    <div class="qv-content">
      <button class="qv-close" onclick="closeQuickView()"><i class="fas fa-times"></i></button>
      <div class="qv-image" style="background:var(--light)">
        ${p.image ? `<img src="${p.image}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover"/>` : `<div class="qv-emoji">${p.emoji || '📦'}</div>`}
      </div>
      <div class="qv-info">
        <div class="qv-cat">${p.category}</div>
        <h2>${p.name}</h2>
        <div class="qv-stars">${getStars(p.rating)} <span>(${p.reviews} reviews)</span></div>
        <div class="qv-price">
          <span>${formatPrice(p.price)}</span>
          ${p.oldPrice ? `<span class="qv-old">${formatPrice(p.oldPrice)}</span>` : ''}
        </div>
        <p class="qv-desc">${p.desc}</p>
        <div class="qv-specs">
          ${p.specs.map(s => `<span><i class="fas fa-check"></i> ${s}</span>`).join('')}
        </div>
        <div class="qv-actions">
          <button class="btn-primary" onclick="addToCart(${p.id}); closeQuickView()">
            <i class="fas fa-shopping-cart"></i> Add to Cart
          </button>
          <a href="https://wa.me/256700123456?text=Hi! I'm interested in the ${encodeURIComponent(p.name)}" target="_blank" class="btn-ghost">
            <i class="fab fa-whatsapp"></i> Order via WhatsApp
          </a>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
  setTimeout(() => modal.classList.add('open'), 10);
}
function closeQuickView() {
  const modal = document.getElementById('quickViewModal');
  if (modal) { modal.classList.remove('open'); setTimeout(() => modal.remove(), 300); }
}
