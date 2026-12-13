const productGrid = document.querySelector("#product-grid");
let allProducts = [];

async function loadProducts() {
  try {
    const response = await fetch(API_URL + "/products");
    if (!response.ok) {
      throw new Error("Server error " + response.status);
    }
    const products = await response.json();
    allProducts = products;
    renderProducts(products);
  } catch (error) {
    console.error("Could not load products:", error);
    productGrid.innerHTML = "<p>Sorry, products could not be loaded.</p>";
  }
}

function renderProducts(products) {
  productGrid.innerHTML = products.map(function (product) {
    return `
      <article class="col">
        <div class="product-card">
          <a href="product.html?id=${product._id}">
            <img class="product-card-image" src="${product.image}" alt="${product.name}">
          </a>
          <div class="product-card-body">
            <h2 class="product-card-name"><a href="product.html?id=${product._id}">${product.name}</a></h2>
            <p class="product-card-price">Rs. ${product.price.toLocaleString("en-US")}</p>
            <button class="add-to-cart-btn" type="button" data-id="${product._id}">Add to Cart</button>
          </div>
        </div>
      </article>`;
  }).join("");
}

productGrid.addEventListener("click", function (event) {
  if (!event.target.classList.contains("add-to-cart-btn")) return;

  const id = event.target.dataset.id;
  const product = allProducts.find(function (p) {
    return p._id === id;
  });
  addToCart(product);
});

loadProducts();