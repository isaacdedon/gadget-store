// =============================================
// DEDONIC GADGETS — PRODUCTS PAGE JS
// =============================================

let currentProducts = [...PRODUCTS];
let currentView = 'grid';

document.addEventListener('DOMContentLoaded', () => {
  checkUrlCategory();
  renderProducts(currentProducts);
  updateCartCount();
});

// Check URL ?cat= param and pre-tick matching checkbox
function checkUrlCategory() {
  const params = new URLSearchParams(window.location.search);
  const cat = params.get('cat');
  if (!cat) return;
  const checkbox = document.querySelector(`.filter-group input[value="${cat}"]`);
  if (checkbox) {
    checkbox.checked = true;
    applyFilters();
  }
}

function renderProducts(list) {
  const grid      = document.getElementById('productsGrid');
  const noResults = document.getElementById('noResults');
  const count     = document.getElementById('resultsCount');
  if (!grid) return;

  if (count) count.textContent = list.length;

  if (list.length === 0) {
    grid.innerHTML = '';
    if (noResults) noResults.style.display = 'flex';
    return;
  }
  if (noResults) noResults.style.display = 'none';

  grid.className = `products-grid${currentView === 'list' ? ' list-view' : ''}`;
  grid.innerHTML = list.map(buildProductCard).join('');

  // Staggered fade-in
  grid.querySelectorAll('.product-card').forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    setTimeout(() => {
      card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, i * 50);
  });
}

function applyFilters() {
  // Collect checked categories
  const categories = [...document.querySelectorAll('.filter-group input[type="checkbox"]')]
    .filter(cb => ['phones','laptops','audio','wearables','tablets','accessories'].includes(cb.value) && cb.checked)
    .map(cb => cb.value);

  // Collect checked brands
  const brands = [...document.querySelectorAll('.filter-group input[type="checkbox"]')]
    .filter(cb => ['Apple','Samsung','Tecno','Dell','HP','Sony','Beats','Xiaomi','Anker','Raypow'].includes(cb.value) && cb.checked)
    .map(cb => cb.value);

  const maxPrice = parseInt(document.getElementById('priceRange')?.value || 15000000);
  const inStock  = document.querySelector('input[value="instock"]')?.checked;
  const onSale   = document.querySelector('input[value="sale"]')?.checked;

  currentProducts = PRODUCTS.filter(p => {
    if (categories.length && !categories.includes(p.category)) return false;
    if (brands.length    && !brands.includes(p.brand))         return false;
    if (p.price > maxPrice)                                     return false;
    if (inStock && !p.inStock)                                  return false;
    if (onSale  && !p.oldPrice)                                 return false;
    return true;
  });

  renderProducts(currentProducts);
}

function clearFilters() {
  document.querySelectorAll('.filter-sidebar input[type="checkbox"]').forEach(cb => cb.checked = false);
  const range = document.getElementById('priceRange');
  if (range) { range.value = 15000000; updatePriceDisplay(15000000); }
  currentProducts = [...PRODUCTS];
  renderProducts(currentProducts);
}

function sortProducts(value) {
  let sorted = [...currentProducts];
  if (value === 'price-asc')  sorted.sort((a, b) => a.price - b.price);
  if (value === 'price-desc') sorted.sort((a, b) => b.price - a.price);
  if (value === 'name-asc')   sorted.sort((a, b) => a.name.localeCompare(b.name));
  if (value === 'rating')     sorted.sort((a, b) => b.rating - a.rating);
  renderProducts(sorted);
}

function filterProductsSearch(query) {
  if (!query.trim()) { renderProducts(PRODUCTS); return; }
  const q = query.toLowerCase();
  renderProducts(PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q)     ||
    p.category.toLowerCase().includes(q) ||
    p.brand.toLowerCase().includes(q)    ||
    p.desc.toLowerCase().includes(q)
  ));
}

function updatePriceDisplay(val) {
  const el = document.getElementById('priceDisplay');
  if (el) el.textContent = 'UGX ' + parseInt(val).toLocaleString();
}

function setView(view, btn) {
  currentView = view;
  document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderProducts(currentProducts);
}

function toggleSidebar() {
  document.getElementById('filterSidebar')?.classList.toggle('open');
}
