// CART STATE WITH LOCALSTORAGE
let cart = JSON.parse(localStorage.getItem('cart')) || [];

const cartBtn = document.getElementById('cartBtn');
const cartDrawer = document.getElementById('cartDrawer');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const totalPrice = document.getElementById('totalPrice');

cartBtn.addEventListener('click', () => {
  cartDrawer.classList.add('open');
});

closeCart.addEventListener('click', () => {
  cartDrawer.classList.remove('open');
});

document.querySelectorAll('.addToCart').forEach(btn => {
  btn.addEventListener('click', () => {
    const name = btn.dataset.name;
    const price = parseFloat(btn.dataset.price);

    const existing = cart.find(item => item.name === name);
    if (existing) {
      existing.qty++;
    } else {
      cart.push({ name, price, qty: 1 });
    }

    saveCart();
    updateCart();
  });
});

function updateCart() {
  cartItems.innerHTML = '';
  let total = 0;

  cart.forEach((item, index) => {
    const row = document.createElement('div');
    row.className = 'cart-item';

    row.innerHTML = `
      <span>${item.name} — €${item.price.toFixed(2)}</span>
      <div class="qty-controls">
        <button class="qty-btn" data-index="${index}" data-action="minus">-</button>
        <span>${item.qty}</span>
        <button class="qty-btn" data-index="${index}" data-action="plus">+</button>
        <button class="remove-btn" data-index="${index}">✕</button>
      </div>
    `;

    cartItems.appendChild(row);
    total += item.price * item.qty;
  });

  totalPrice.textContent = total.toFixed(2);
  saveCart();
}

// Quantity / Remove Buttons
document.addEventListener('click', e => {
  if (e.target.classList.contains('qty-btn')) {
    const index = e.target.dataset.index;
    const action = e.target.dataset.action;

    if (action === 'minus') cart[index].qty--;
    if (action === 'plus') cart[index].qty++;

    if (cart[index].qty <= 0) cart.splice(index, 1);

    updateCart();
  }

  if (e.target.classList.contains('remove-btn')) {
    const index = e.target.dataset.index;
    cart.splice(index, 1);
    updateCart();
  }
});

function clearCart() {
  cart = [];
  updateCart();
}

document.addEventListener('DOMContentLoaded', () => {
  const clearBtn = document.createElement('button');
  clearBtn.textContent = 'Clear Cart';
  clearBtn.id = 'clearCart';
  clearBtn.style.marginTop = '15px';
  clearBtn.addEventListener('click', clearCart);
  cartDrawer.appendChild(clearBtn);

  updateCart();
});

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}
