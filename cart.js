// =============================================
// DEDONIC GADGETS — CART JS
// =============================================

document.addEventListener('DOMContentLoaded', () => {
  renderCart();
  updateCartCount();
});

function renderCart() {
  const cart    = getCart();
  const layout  = document.getElementById('cartLayout');
  const empty   = document.getElementById('emptyCart');
  if (!layout) return;

  if (cart.length === 0) {
    layout.style.display = 'none';
    if (empty) empty.style.display = 'flex';
    return;
  }
  if (empty) empty.style.display = 'none';
  layout.style.display = 'grid';

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const delivery = subtotal > 2000000 ? 0 : 15000;
  const total    = subtotal + delivery;

  // Build cart items HTML
  const itemsHtml = cart.map(item => {
    // Find product to get image
    const product = PRODUCTS.find(p => p.id === item.id);
    const imgHtml = product && product.image
      ? `<img class="ci-img" src="${product.image}" alt="${item.name}" onerror="this.style.display='none'"/>`
      : `<span style="font-size:1.8rem">${item.emoji || '📦'}</span>`;

    return `
      <div class="cart-item" id="cart-item-${item.id}">
        <div class="ci-emoji">${imgHtml}</div>
        <div class="ci-info">
          <h3>${item.name}</h3>
          <span class="ci-price">${formatPrice(item.price)} each</span>
        </div>
        <div class="ci-qty">
          <button onclick="changeQty(${item.id}, -1)" aria-label="Decrease">
            <i class="fas fa-minus"></i>
          </button>
          <span>${item.qty}</span>
          <button onclick="changeQty(${item.id}, 1)" aria-label="Increase">
            <i class="fas fa-plus"></i>
          </button>
        </div>
        <div class="ci-subtotal">${formatPrice(item.price * item.qty)}</div>
        <button class="ci-remove" onclick="removeFromCart(${item.id})" aria-label="Remove item">
          <i class="fas fa-trash"></i>
        </button>
      </div>
    `;
  }).join('');

  // Build WhatsApp message
  const waItems = cart.map(i => `- ${i.name} x${i.qty} = ${formatPrice(i.price * i.qty)}`).join('%0A');
  const waTotal = formatPrice(total);
  const waUrl   = `https://wa.me/256700123456?text=Hi! I'd like to order:%0A${encodeURIComponent(waItems)}%0A%0ATotal: ${encodeURIComponent(waTotal)}`;

  layout.innerHTML = `
    <div class="cart-items">
      <h2 class="cart-title">
        <i class="fas fa-shopping-cart"></i>
        Cart (${cart.length} item${cart.length !== 1 ? 's' : ''})
      </h2>
      ${itemsHtml}
      <div class="cart-actions">
        <a href="products.html" class="btn-ghost">
          <i class="fas fa-arrow-left"></i> Continue Shopping
        </a>
        <button class="btn-danger" onclick="clearCart()">
          <i class="fas fa-trash"></i> Clear Cart
        </button>
      </div>
    </div>

    <div class="cart-summary">
      <h3>Order Summary</h3>
      <div class="summary-row">
        <span>Subtotal (${cart.reduce((s, i) => s + i.qty, 0)} items)</span>
        <span>${formatPrice(subtotal)}</span>
      </div>
      <div class="summary-row">
        <span>Delivery</span>
        <span>${delivery === 0
          ? '<span class="free-delivery">FREE</span>'
          : formatPrice(delivery)
        }</span>
      </div>
      ${delivery > 0 ? `
        <div class="summary-note">
          <i class="fas fa-info-circle"></i>
          Free delivery on orders above UGX 2,000,000
        </div>` : ''}
      <div class="summary-row total-row">
        <span>Total</span>
        <span>${formatPrice(total)}</span>
      </div>
      <div class="summary-payments">
        <span>Pay via:</span>
        <div class="payment-icons">
          <span class="pay-badge mtn">MTN MoMo</span>
          <span class="pay-badge airtel">Airtel Money</span>
          <span class="pay-badge card">VISA / MC</span>
        </div>
      </div>
      <button class="btn-primary full-width" onclick="checkout()" style="margin-bottom:10px">
        <i class="fas fa-lock"></i> Proceed to Checkout
      </button>
      <a href="${waUrl}" class="btn-ghost full-width whatsapp-order" target="_blank" rel="noopener">
        <i class="fab fa-whatsapp"></i> Order via WhatsApp
      </a>
      <div class="summary-secure">
        <i class="fas fa-shield-alt"></i> Secure &amp; Encrypted Checkout
      </div>
    </div>
  `;
}

function changeQty(id, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart.splice(cart.indexOf(item), 1);
  }
  saveCart(cart);
  renderCart();
}

function removeFromCart(id) {
  const cart = getCart().filter(i => i.id !== id);
  saveCart(cart);
  renderCart();
}

function clearCart() {
  if (confirm('Remove all items from your cart?')) {
    saveCart([]);
    renderCart();
  }
}

function checkout() {
  const cart     = getCart();
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const delivery = subtotal > 2000000 ? 0 : 15000;
  const total    = subtotal + delivery;
  const waItems  = cart.map(i => `- ${i.name} x${i.qty} = ${formatPrice(i.price * i.qty)}`).join('%0A');
  const waUrl    = `https://wa.me/256700123456?text=Hi! I'd like to place an order:%0A${encodeURIComponent(waItems)}%0A%0ATotal: ${encodeURIComponent(formatPrice(total))}`;
  window.open(waUrl, '_blank', 'noopener');
}
