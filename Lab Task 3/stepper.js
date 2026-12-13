let quantity = 1;
const quantityText = document.querySelector("#quantity");
const minusBtn = document.querySelector("#minus");
const plusBtn = document.querySelector("#plus");

plusBtn.addEventListener("click", function () {
  quantity++;
  quantityText.textContent = quantity;
});

minusBtn.addEventListener("click", function () {
  if (quantity > 1) {
    quantity--;
    quantityText.textContent = quantity;
  }
});