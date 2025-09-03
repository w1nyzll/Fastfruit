const PRODUCTS = [ 
  { id: 'avo-milk', name: 'อโวคาโด้นม', image: '', basePrice: 25, description: 'อโวคาโด ปั่นกับนม หอมมัน', variants: [
    { id: 'cup', label: 'แก้ว', price: 0 }, { id: 'bottle', label: 'ขวด', price: 5 }
  ]},
  { id: 'avo-fresh-milk', name: 'อโวคาโด้นมสด', image: '', basePrice: 25, description: 'อโวคาโด กับนมสดเข้มข้น', variants: [
    { id: 'cup', label: 'แก้ว', price: 0 }, { id: 'bottle', label: 'ขวด', price: 5 }
  ]},
  { id: 'orange', name: 'ส้ม', image: '', basePrice: 25, description: 'น้ำส้มคั้นสด', variants: [
    { id: 'cup', label: 'แก้ว', price: 0 }, { id: 'bottle', label: 'ขวด', price: 5 }
  ]},
  { id: 'passion', name: 'เสาวรส', image: '', basePrice: 25, description: 'เปรี้ยวหวานสดชื่น', variants: [
    { id: 'cup', label: 'แก้ว', price: 0 }, { id: 'bottle', label: 'ขวด', price: 5 }
  ]},
  { id: 'strawberry', name: 'สตอเบอร์รี่', image: '', basePrice: 25, description: 'หอมหวานจากธรรมชาติ', variants: [
    { id: 'cup', label: 'แก้ว', price: 0 }, { id: 'bottle', label: 'ขวด', price: 5 }
  ]},
  { id: 'pomelo', name: 'ส้มโอ', image: '', basePrice: 25, description: 'หวานอมเปรี้ยวกำลังดี', variants: [
    { id: 'cup', label: 'แก้ว', price: 0 }, { id: 'bottle', label: 'ขวด', price: 5 }
  ]},
  { id: 'watermelon', name: 'แตงโม', image: '', basePrice: 25, description: 'เย็นชื่นใจ', variants: [
    { id: 'cup', label: 'แก้ว', price: 0 }, { id: 'bottle', label: 'ขวด', price: 5 }
  ]},
  { id: 'dragonfruit', name: 'แก้วมังกร', image: '', basePrice: 25, description: 'ไฟเบอร์สูง สดชื่น', variants: [
    { id: 'cup', label: 'แก้ว', price: 0 }, { id: 'bottle', label: 'ขวด', price: 5 }
  ]},
  { id: 'apple', name: 'แอปเปิล', image: '', basePrice: 25, description: 'หอมกรอบ', variants: [
    { id: 'cup', label: 'แก้ว', price: 0 }, { id: 'bottle', label: 'ขวด', price: 5 }
  ]},
  { id: 'carrot', name: 'แครอท', image: '', basePrice: 25, description: 'บำรุงสายตา', variants: [
    { id: 'cup', label: 'แก้ว', price: 0 }, { id: 'bottle', label: 'ขวด', price: 5 }
  ]},
  { id: 'mango', name: 'มะม่วง', image: '', basePrice: 25, description: 'หอมหวาน ถูกใจ', variants: [
    { id: 'cup', label: 'แก้ว', price: 0 }, { id: 'bottle', label: 'ขวด', price: 5 }
  ]},
];


const state = {
  cart: [], // {productId, variantId, qty}
};

const els = {
  grid: document.getElementById('productGrid'),
  cartDrawer: document.getElementById('cartDrawer'),
  cartBackdrop: document.getElementById('cartBackdrop'),
  openCartBtn: document.getElementById('openCartBtn'),
  closeCartBtn: document.getElementById('closeCartBtn'),
  cartItems: document.getElementById('cartItems'),
  cartTotal: document.getElementById('cartTotal'),
  cartCount: document.getElementById('cartCount'),
  checkoutBtn: document.getElementById('checkoutBtn'),
  nav: document.querySelector('.nav'),
  navToggle: document.querySelector('.nav-toggle'),
};

function formatBaht(amount) { return '฿' + amount.toFixed(0); }

function getProductById(id) { return PRODUCTS.find(p => p.id === id); }

function getVariantPrice(product, variantId) {
  const variant = product.variants.find(v => v.id === variantId);
  return product.basePrice + (variant ? variant.price : 0);
}

function renderProducts() {
  const frag = document.createDocumentFragment();
  PRODUCTS.forEach(product => {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.innerHTML = `
      <div class="product-media">${product.emoji}</div>
      <div class="product-body">
        <h3 class="product-title">${product.name}</h3>
        <p class="product-desc">${product.description}</p>
        <div class="variant-row" role="group" aria-label="เลือกรูปแบบ">
          ${product.variants.map((v, i) => `<button class="variant-chip ${i===0?'active':''}" data-variant="${v.id}">${v.label}</button>`).join('')}
        </div>
        <div class="qty-row">
          <span class="price" data-price></span>
          <input class="qty-input" type="number" min="1" value="1" aria-label="จำนวน" />
          <button class="btn btn-primary add-to-cart">เพิ่มลงตะกร้า</button>
        </div>
      </div>
    `;
    const activeVariantId = product.variants[0].id;
    const priceEl = card.querySelector('[data-price]');
    priceEl.textContent = formatBaht(getVariantPrice(product, activeVariantId));

    // Variant interaction
    card.querySelectorAll('.variant-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        card.querySelectorAll('.variant-chip').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const vId = btn.getAttribute('data-variant');
        priceEl.textContent = formatBaht(getVariantPrice(product, vId));
      });
    });

    // Add to cart
    card.querySelector('.add-to-cart').addEventListener('click', () => {
      const variantId = card.querySelector('.variant-chip.active').getAttribute('data-variant');
      const qty = Math.max(1, parseInt(card.querySelector('.qty-input').value || '1', 10));
      addToCart(product.id, variantId, qty);
    });

    frag.appendChild(card);
  });
  els.grid.appendChild(frag);
}

function addToCart(productId, variantId, qty) {
  const existing = state.cart.find(i => i.productId === productId && i.variantId === variantId);
  if (existing) existing.qty += qty; else state.cart.push({ productId, variantId, qty });
  renderCart();
  openCart();
}

function updateQty(productId, variantId, qty) {
  const item = state.cart.find(i => i.productId === productId && i.variantId === variantId);
  if (!item) return;
  item.qty = Math.max(1, qty);
  renderCart();
}

function removeItem(productId, variantId) {
  state.cart = state.cart.filter(i => !(i.productId === productId && i.variantId === variantId));
  renderCart();
}

function calcTotals() {
  let total = 0, count = 0;
  state.cart.forEach(i => {
    const p = getProductById(i.productId);
    const price = getVariantPrice(p, i.variantId);
    total += price * i.qty;
    count += i.qty;
  });
  return { total, count };
}

function renderCart() {
  els.cartItems.innerHTML = '';
  const frag = document.createDocumentFragment();
  state.cart.forEach(i => {
    const p = getProductById(i.productId);
    const price = getVariantPrice(p, i.variantId);
    const row = document.createElement('div');
    row.className = 'cart-row';
    row.innerHTML = `
      <div>
        <div class="cart-row-title">${p.emoji} ${p.name} - ${p.variants.find(v=>v.id===i.variantId)?.label || ''}</div>
        <div class="cart-row-sub">${formatBaht(price)} x ${i.qty}</div>
      </div>
      <div class="cart-row-controls">
        <input type="number" min="1" value="${i.qty}" aria-label="จำนวน" class="qty-input" />
        <button class="icon-btn" title="ลบ">🗑️</button>
      </div>
    `;
    const qtyInput = row.querySelector('input');
    qtyInput.addEventListener('change', () => {
      const val = Math.max(1, parseInt(qtyInput.value || '1', 10));
      updateQty(i.productId, i.variantId, val);
    });
    row.querySelector('button').addEventListener('click', () => removeItem(i.productId, i.variantId));
    frag.appendChild(row);
  });
  els.cartItems.appendChild(frag);
  const { total, count } = calcTotals();
  els.cartTotal.textContent = formatBaht(total);
  els.cartCount.textContent = String(count);
}

function openCart() {
  els.cartDrawer.classList.add('open');
  els.cartDrawer.setAttribute('aria-hidden', 'false');
}
function closeCart() {
  els.cartDrawer.classList.remove('open');
  els.cartDrawer.setAttribute('aria-hidden', 'true');
}

function wireUI() {
  els.openCartBtn.addEventListener('click', openCart);
  els.closeCartBtn.addEventListener('click', closeCart);
  els.cartBackdrop.addEventListener('click', closeCart);
  els.checkoutBtn.addEventListener('click', () => {
    if (!state.cart.length) { alert('ยังไม่มีสินค้าในตะกร้า'); return; }
    const summary = state.cart.map(i => {
      const p = getProductById(i.productId);
      const label = p.variants.find(v=>v.id===i.variantId)?.label || '';
      const price = getVariantPrice(p, i.variantId);
      return `- ${p.name} (${label}) x ${i.qty} = ${formatBaht(price * i.qty)}`;
    }).join('\n');
    const { total } = calcTotals();
    alert(`สรุปคำสั่งซื้อ\n\n${summary}\n\nรวมทั้งสิ้น: ${formatBaht(total)}\n\nกรุณาติดต่อร้านเพื่อยืนยันการสั่งซื้อ`);
  });

  // Mobile nav toggle
  if (els.navToggle) {
    els.navToggle.addEventListener('click', () => {
      const expanded = els.navToggle.getAttribute('aria-expanded') === 'true';
      els.navToggle.setAttribute('aria-expanded', String(!expanded));
      els.nav.classList.toggle('open');
    });
  }
}

function init() {
  renderProducts();
  renderCart();
  wireUI();
}

document.addEventListener('DOMContentLoaded', init);


