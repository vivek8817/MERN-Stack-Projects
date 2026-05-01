const Product = require("../models/product.model");

exports.createProduct = async (req, res) => {
  try {
    const { title, price, image } = req.body;

    const product = await Product.create({
      title,
      price,
      image,
    });

    res.status(201).json({
      message: "Product created",
      product,
    });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};