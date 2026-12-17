const mongoose = require("mongoose");
const config = require("config");
const Product = require("./models/Product");

const products = [];
for (let i = 1; i <= 8; i++) {
  products.push({
    name: "Product " + i,
    description: "A comfortable everyday item made from soft fabric.",
    price: 1500 + i * 500,
    image: "images/p" + i + ".jpg"
  });
}

async function seed() {
  await mongoose.connect(config.get("mongoURI"));
  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log("Seeded " + products.length + " products");
  await mongoose.disconnect();
}

seed();