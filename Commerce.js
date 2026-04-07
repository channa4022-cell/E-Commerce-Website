// Sample Products Data
const products = [
  { id: 1, name: "T-Shirt", price: 499, image: "https://via.placeholder.com/200" },
  { id: 2, name: "Shoes", price: 1499, image: "https://via.placeholder.com/200" },
  { id: 3, name: "Watch", price: 999, image: "https://via.placeholder.com/200" },
  { id: 4, name: "Headphones", price: 1999, image: "https://via.placeholder.com/200" }
];

// Cart Array (load from localStorage)
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// DOM Elements
const productsDiv = document.getElementById("products");
const cartDiv = document.getElementById("cart");
const totalSpan = document.getElementById("total");

// Render Products
function renderProducts() {
  productsDiv.innerHTML = products.map(product => `
    <div class="product">
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>₹${product.price}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    </div>
  `).join("");
}

// Add to Cart
function addToCart(id) {
  const item = cart.find(p => p.id === id);

  if (item) {
    item.quantity++;
  } else {
    const product = products.find(p => p.id === id);
    cart.push({ ...product, quantity: 1 });
  }

  updateCart();
}

// Remove Item
function removeItem(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

// Change Quantity
function changeQuantity(id, action) {
  const item = cart.find(p => p.id === id);

  if (action === "increase") {
    item.quantity++;
  } else if (action === "decrease") {
    item.quantity--;
    if (item.quantity <= 0) {
      removeItem(id);
      return;
    }
  }

  updateCart();
}

// Update Cart UI + LocalStorage
function updateCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

// Render Cart
function renderCart() {
  if (cart.length === 0) {
    cartDiv.innerHTML = "<p>Your cart is empty 🛒</p>";
    totalSpan.textContent = "0";
    return;
  }

  cartDiv.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div>
        <strong>${item.name}</strong><br>
        ₹${item.price} × ${item.quantity}
      </div>
      <div>
        <button onclick="changeQuantity(${item.id}, 'decrease')">➖</button>
        <button onclick="changeQuantity(${item.id}, 'increase')">➕</button>
        <button onclick="removeItem(${item.id})">❌</button>
      </div>
    </div>
  `).join("");

  // Calculate Total
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  totalSpan.textContent = total;
}

// Init App
renderProducts();
renderCart();
