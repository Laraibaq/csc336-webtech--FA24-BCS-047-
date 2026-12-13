const API_URL = "http://localhost:5001/api";

let cart = [];

function loadCart() {
  cart = JSON.parse(localStorage.getItem("cart")) || [];
}

loadCart();

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartCount() {
  const total = cart.reduce(function (sum, item) {
    return sum + item.qty;
  }, 0);
  document.querySelector("#cart-count").textContent = total;
}

function addToCart(product) {
  loadCart();

  const existing = cart.find(function (item) {
    return item.id === product._id;
  });

  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id: product._id, name: product.name, price: product.price, image: product.image, qty: 1 });
  }

  saveCart();
  updateCartCount();
}

const cartItems = document.querySelector("#cart-items");
const cartTotal = document.querySelector("#cart-total");

function renderCart() {
  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Your cart is empty.</p>";
    cartTotal.textContent = "";
    return;
  }

  cartItems.innerHTML = cart.map(function (item) {
    return `
      <div class="cart-row">
        <img src="${item.image}" alt="${item.name}" width="60">
        <span class="cart-name">${item.name}</span>
        <span>Rs. ${item.price.toLocaleString("en-US")}</span>
        <button type="button" data-action="minus" data-id="${item.id}">-</button>
        <span>${item.qty}</span>
        <button type="button" data-action="plus" data-id="${item.id}">+</button>
        <button type="button" data-action="remove" data-id="${item.id}">Remove</button>
      </div>`;
  }).join("");

  const total = cart.reduce(function (sum, item) {
    return sum + item.price * item.qty;
  }, 0);
  cartTotal.textContent = "Total: Rs. " + total.toLocaleString("en-US");
}

if (cartItems) {
  cartItems.addEventListener("click", function (event) {
    const action = event.target.dataset.action;
    if (!action) return;

    const id = event.target.dataset.id;
    const item = cart.find(function (i) {
      return i.id === id;
    });

    if (action === "plus") {
      item.qty++;
    } else if (action === "minus") {
      item.qty--;
      if (item.qty === 0) {
        cart = cart.filter(function (i) { return i.id !== id; });
      }
    } else if (action === "remove") {
      cart = cart.filter(function (i) { return i.id !== id; });
    }

    saveCart();
    updateCartCount();
    renderCart();
  });

  renderCart();
}

updateCartCount();

window.addEventListener("pageshow", function () {
  loadCart();
  updateCartCount();
  if (cartItems) renderCart();
});