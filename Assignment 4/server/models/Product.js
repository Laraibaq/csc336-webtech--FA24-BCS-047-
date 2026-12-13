const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, trim: true },
  price: { type: Number, required: true, min: 0 },
  image: { type: String, default: "https://placehold.co/300x300" }
});

module.exports = mongoose.model("Product", ProductSchema);