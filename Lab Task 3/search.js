const products = [
  "Blue Shirt",
  "Red Shirt",
  "Black Jeans",
  "Denim Jacket",
  "White Sneakers",
  "Leather Belt",
  "Wool Sweater",
  "Cotton Socks",
  "Summer Cap",
  "Canvas Bag"
];

const searchBox = document.querySelector("#search");
const list = document.querySelector("#results");

function showProducts(items) {
  if (items.length === 0) {
    list.innerHTML = "<li>No products found.</li>";
    return;
  }

  list.innerHTML = items.map(function (name) {
    return "<li>" + name + "</li>";
  }).join("");
}

searchBox.addEventListener("input", function () {
  const text = searchBox.value.toLowerCase().trim();

  const matches = products.filter(function (name) {
    return name.toLowerCase().includes(text);
  });

  showProducts(matches);
});

showProducts(products);