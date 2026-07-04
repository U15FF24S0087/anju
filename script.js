const products = [
  {
    id: 1,
    title: 'Sculpted Blazer',
    category: 'Women',
    price: 129,
    image:
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=80',
    badge: 'Bestseller',
  },
  {
    id: 2,
    title: 'Relaxed Linen Shirt',
    category: 'Men',
    price: 84,
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80',
    badge: 'New',
  },
  {
    id: 3,
    title: 'Signature Tote',
    category: 'Accessories',
    price: 69,
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
    badge: 'Limited',
  },
  {
    id: 4,
    title: 'Silk Wrap Dress',
    category: 'Women',
    price: 152,
    image:
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80',
    badge: 'Editor Pick',
  },
  {
    id: 5,
    title: 'Urban Knit Jacket',
    category: 'Men',
    price: 118,
    image:
      'https://images.unsplash.com/photo-1487412912498-0447578fcca8?auto=format&fit=crop&w=800&q=80',
    badge: 'Trending',
  },
  {
    id: 6,
    title: 'Pearl Chain Set',
    category: 'Accessories',
    price: 54,
    image:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80',
    badge: 'Giftable',
  },
];

const state = {
  category: 'All',
  search: '',
  cart: [],
};

const productsGrid = document.getElementById('productsGrid');
const filterButtons = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('searchInput');
const cartToggle = document.getElementById('cartToggle');
const closeCart = document.getElementById('closeCart');
const cartDrawer = document.getElementById('cartDrawer');
const overlay = document.getElementById('overlay');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const checkoutButton = document.getElementById('checkoutButton');
const toast = document.getElementById('toast');

function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => toast.classList.remove('show'), 1800);
}

function getFilteredProducts() {
  return products.filter((product) => {
    const matchesCategory =
      state.category === 'All' || product.category === state.category;
    const matchesSearch = product.title
      .toLowerCase()
      .includes(state.search.toLowerCase());
    return matchesCategory && matchesSearch;
  });
}

function renderProducts() {
  const filtered = getFilteredProducts();
  if (!filtered.length) {
    productsGrid.innerHTML = '<p class="empty">No matches found. Try another search.</p>';
    return;
  }

  productsGrid.innerHTML = filtered
    .map(
      (product) => `
        <article class="product-card">
          <img src="${product.image}" alt="${product.title}" />
          <div class="product-info">
            <div class="product-top">
              <div>
                <h3>${product.title}</h3>
                <p>${product.category}</p>
              </div>
              <span class="price-tag">${formatCurrency(product.price)}</span>
            </div>
            <div class="product-actions">
              <span class="badge">${product.badge}</span>
              <button class="primary-btn" data-add="${product.id}">Add to cart</button>
            </div>
          </div>
        </article>
      `
    )
    .join('');
}

function renderCart() {
  if (!state.cart.length) {
    cartItems.innerHTML = '<p class="empty">Your cart is empty.</p>';
    cartCount.textContent = '0';
    cartTotal.textContent = formatCurrency(0);
    return;
  }

  cartItems.innerHTML = state.cart
    .map(
      (item) => `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.title}" />
          <div style="flex:1">
            <strong>${item.title}</strong>
            <p style="margin:0.3rem 0;color:var(--muted)">${formatCurrency(item.price)}</p>
          </div>
        </div>
      `
    )
    .join('');

  cartCount.textContent = state.cart.length;
  const total = state.cart.reduce((sum, item) => sum + item.price, 0);
  cartTotal.textContent = formatCurrency(total);
}

function openCart() {
  cartDrawer.classList.add('open');
  overlay.classList.add('show');
}

function closeDrawer() {
  cartDrawer.classList.remove('open');
  overlay.classList.remove('show');
}

function addToCart(id) {
  const product = products.find((item) => item.id === Number(id));
  if (!product) return;
  state.cart.push(product);
  renderCart();
  showToast(`${product.title} added to cart`);
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');
    state.category = button.dataset.category;
    renderProducts();
  });
});

searchInput.addEventListener('input', (event) => {
  state.search = event.target.value;
  renderProducts();
});

cartToggle.addEventListener('click', openCart);
closeCart.addEventListener('click', closeDrawer);
overlay.addEventListener('click', closeDrawer);
checkoutButton.addEventListener('click', () => {
  if (!state.cart.length) {
    showToast('Your cart is empty');
    return;
  }
  showToast('Checkout is ready — thank you for shopping with LunaStyle');
  state.cart = [];
  renderCart();
  closeDrawer();
});

document.addEventListener('click', (event) => {
  const trigger = event.target.closest('[data-add]');
  if (trigger) {
    addToCart(trigger.dataset.add);
  }
});

document.querySelector('.newsletter-form').addEventListener('submit', (event) => {
  event.preventDefault();
  showToast('You are on the list — welcome to LunaStyle');
});

renderProducts();
renderCart();
