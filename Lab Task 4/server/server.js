const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

const products = [
  { id: 1, name: "Red T-Shirt", price: 2000, description: "Soft cotton t-shirt for everyday wear." },
  { id: 2, name: "Blue Jeans", price: 4500, description: "Comfortable denim jeans with a regular fit." },
  { id: 3, name: "Slate Hoodie", price: 5500, description: "Warm hoodie with a front pocket." },
  { id: 4, name: "Mustard Shorts", price: 3000, description: "Light shorts for hot days." },
  { id: 5, name: "Maroon Cap", price: 1500, description: "Adjustable cap with a curved brim." },
  { id: 6, name: "Black Long Sleeve", price: 3500, description: "Plain long sleeve shirt for cooler weather." }
];

app.get("/api/products", function (req, res) {
  res.status(200).json(products);
});

app.listen(5002, function () {
  console.log("Server running on http://localhost:5002");
});