// -------------------------
// CART STATE + LOCAL STORAGE
// -------------------------
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Save cart to localStorage
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}
// HERO SLIDER (variable-driven scale approach)
(function() {
  const slider = document.querySelector('.hero-slider');
  if (!slider) return;

  const slides = Array.from(document.querySelectorAll('.hero-slider .slide'));
  if (!slides.length) return;

  let index = 0;
  const DELAY = 5000; // 5s per slide

  // remove any active class (in case markup had it)
  slides.forEach(s => s.classList.remove('active'));

  // Preload background images (optional)
  slides.forEach(slide => {
    const bg = slide.style.backgroundImage;
    if (!bg) return;
    const m = bg.match(/url\(["']?(.*?)["']?\)/);
    if (m && m[1]) {
      const img = new Image();
      img.src = m[1];
    }
  });

  // Wait for two animation frames so the browser paints the non-active state
  function startSlider() {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        // Now toggle the active class so the transition fires
        slides[0].classList.add('active');

        // start cycling
        setInterval(() => {
          slides[index].classList.remove('active');
          index = (index + 1) % slides.length;
          slides[index].classList.add('active');
        }, DELAY);
      });
    });
  }

  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    startSlider();
  } else {
    document.addEventListener('DOMContentLoaded', startSlider);
  }
})();






// -------------------------
// CART DRAWER ELEMENTS
// -------------------------
const cartBtn = document.getElementById("cart-btn");
const cartDrawer = document.getElementById("cart-drawer");
const closeCartBtn = document.getElementById("close-cart");
const clearCartBtn = document.getElementById("clear-cart");
const cartItemsContainer = document.getElementById("cart-items");
const totalPriceEl = document.getElementById("cart-total");

// OPEN CART
cartBtn.addEventListener("click", () => {
    cartDrawer.classList.add("open");
});

// CLOSE CART
closeCartBtn.addEventListener("click", () => {
    cartDrawer.classList.remove("open");
});

// -------------------------
// TOAST NOTIFICATION
// -------------------------
const toast = document.createElement("div");
toast.id = "toast";
toast.style.position = "fixed";
toast.style.bottom = "20px";
toast.style.right = "20px";
toast.style.background = "#222";
toast.style.color = "#fff";
toast.style.padding = "12px 18px";
toast.style.borderRadius = "6px";
toast.style.opacity = "0";
toast.style.transition = "opacity 0.4s ease";
toast.style.zIndex = "9999";
toast.style.pointerEvents = "none";
document.body.appendChild(toast);

function showToast(message) {
    toast.textContent = message;
    toast.style.opacity = "1";

    setTimeout(() => {
        toast.style.opacity = "0";
    }, 1500);
}

// -------------------------
// CART FUNCTIONS
// -------------------------

// Add item to cart
function addToCart(name, price) {
    const existing = cart.find(item => item.name === name);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ name, price, quantity: 1 });
    }
    saveCart();
    renderCart();
    showToast(`${name} added to cart!`);
}

// Decrease quantity of item
function decreaseItem(name) {
    const item = cart.find(i => i.name === name);
    if (item) {
        item.quantity -= 1;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.name !== name);
        }
    }
    saveCart();
    renderCart();
}

// Remove entire item
function removeItem(name) {
    cart = cart.filter(item => item.name !== name);
    saveCart();
    renderCart();
}

// Clear entire cart
function clearCart() {
    cart = [];
    saveCart();
    renderCart();
    showToast("Cart cleared");
}

// -------------------------
// RENDER CART
// -------------------------
function renderCart() {
    cartItemsContainer.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;

        const div = document.createElement("div");
        div.classList.add("cart-item");

        div.innerHTML = `
            <span>${item.name}</span>
            <div class="cart-controls">
                <button class="decrease-btn" data-name="${item.name}">−</button>
                <span class="qty">${item.quantity}</span>
                <button class="increase-btn" data-name="${item.name}">+</button>
                <button class="remove-btn" data-name="${item.name}">✕</button>
                <span class="price">€${(item.price * item.quantity).toFixed(2)}</span>
            </div>
        `;

        cartItemsContainer.appendChild(div);
    });

    totalPriceEl.textContent = "€" + total.toFixed(2);

    // Hook up buttons after rendering
    document.querySelectorAll(".increase-btn").forEach(btn =>
        btn.addEventListener("click", () => {
            const name = btn.dataset.name;
            const price = cart.find(i => i.name === name).price;
            addToCart(name, price);
        })
    );

    document.querySelectorAll(".decrease-btn").forEach(btn =>
        btn.addEventListener("click", () => {
            const name = btn.dataset.name;
            decreaseItem(name);
        })
    );

    document.querySelectorAll(".remove-btn").forEach(btn =>
        btn.addEventListener("click", () => {
            const name = btn.dataset.name;
            removeItem(name);
        })
    );
}

// -------------------------
// ADD TO CART BUTTON EVENTS
// -------------------------
document.querySelectorAll(".add-to-cart").forEach(button => {
    button.addEventListener("click", () => {
        const name = button.dataset.name;
        const price = parseFloat(button.dataset.price);
        addToCart(name, price);
    });
});

// -------------------------
// CLEAR CART BUTTON
// -------------------------
clearCartBtn.addEventListener("click", clearCart);

// -------------------------
// INITIAL RENDER
// -------------------------
renderCart();
