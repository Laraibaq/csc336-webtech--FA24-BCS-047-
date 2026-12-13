const productId = new URLSearchParams(window.location.search).get("id");
const addBtn = document.querySelector(".add-to-cart-btn");
const qtyInput = document.querySelector("input[type='number']");
let currentProduct = null;

async function loadProduct() {
  try {
    const response = await fetch(API_URL + "/products/" + productId);
    if (!response.ok) {
      throw new Error("Product not found");
    }
    currentProduct = await response.json();

    document.querySelector(".product-detail-name").textContent = currentProduct.name;
    document.querySelector(".product-detail-price").textContent = "Rs. " + currentProduct.price.toLocaleString("en-US");
    document.querySelector(".product-detail-description").textContent = currentProduct.description;
    document.querySelector(".product-detail-image").src = currentProduct.image;
  } catch (error) {
    console.error(error);
    document.querySelector(".product-detail").innerHTML = "<p>Product not found.</p>";
  }
}

addBtn.addEventListener("click", function () {
  if (!currentProduct) return;

  const qty = Number(qtyInput.value);
  for (let i = 0; i < qty; i++) {
    addToCart(currentProduct);
  }
});

loadProduct();