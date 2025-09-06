const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

// Get all products
router.get("/", (req, res) => {
  Product.getAll((err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: err });
    }
    res.json(results);
  });
});

// Checkout route
router.post("/checkout", (req, res) => {
  const { cart } = req.body;
  if (!cart || cart.length === 0)
    return res.status(400).json({ message: "Cart is empty" });

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  res.json({ message: `Order placed for ${cart.length} items`, total });
});

module.exports = router;
