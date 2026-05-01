const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    title: String,
    description: String,

    price: Number,

    category: String,

    rating: Number,

    inStock: Boolean,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);