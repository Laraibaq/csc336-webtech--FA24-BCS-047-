const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

router.get("/", async function (req, res) {
  try {
    const products = await Product.find();
    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({ msg: "Server Error" });
  }
});

router.get("/:id", async function (req, res) {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ msg: "Product not found" });
    }
    res.status(200).json(product);
  } catch (err) {
    res.status(404).json({ msg: "Product not found" });
  }
});

module.exports = router;