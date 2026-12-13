const productGrid = document.querySelector("#product-grid");

async function loadProducts() {
  try {
    const response = await fetch("products.json");
    const products = await response.json();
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
          <a href="product.html">
            <img class="product-card-image" src="${product.image}" alt="${product.name}">
          </a>
          <div class="product-card-body">
            <h2 class="product-card-name"><a href="product.html">${product.name}</a></h2>
            <p class="product-card-price">Rs. ${product.price.toLocaleString("en-US")}</p>
            <button class="add-to-cart-btn" type="button" data-id="${product.id}">Add to Cart</button>
          </div>
        </div>
      </article>`;
  }).join("");
}

loadProducts();