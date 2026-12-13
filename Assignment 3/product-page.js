const addBtn = document.querySelector(".add-to-cart-btn");
const qtyInput = document.querySelector("input[type='number']");

addBtn.addEventListener("click", function () {
  const qty = Number(qtyInput.value);

  for (let i = 0; i < qty; i++) {
    addToCart({ id: 1, name: "Product 1", price: 2000, image: "https://placehold.co/300x300" });
  }
});