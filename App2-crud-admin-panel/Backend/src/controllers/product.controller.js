const Product = require("../models/product.model");

// CREATE
exports.createProduct = async (req, res) => {
  try {
    const { title, price, description, category } = req.body;

    if (!title || !price) {
      return res.status(400).json({
        message: "Title and price are required",
      });
    }

    const product = await Product.create({
      title,
      price,
      description,
      category,
    });

    res.status(201).json({
      message: "Product created",
      product,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
};

// GET ALL (before)
// exports.getProducts = async (req, res) => {
//   try {
//     const products = await Product.find();

//     res.status(200).json({
//       products,
//     });
//   } catch {
//     res.status(500).json({ message: "Server error" });
//   }
// };

// GET ALL (after)
exports.getProducts = async (req, res) => {
  try {
    const { search, category, page = 1, limit = 5 } = req.query;

    let query = {};

    // 🔍 search (title)
    if (search) {
      query.title = { $regex: search, $options: "i" };
    }

    // 🎯 filter (category)
    if (category) {
      query.category = category;
    }

    // pagination
    const skip = (page - 1) * limit;

    const products = await Product.find(query)
      .skip(skip)
      .limit(Number(limit));

    const total = await Product.countDocuments(query);

    res.status(200).json({
      total,
      page: Number(page),
      pages: Math.ceil(total / limit),
      products,
    });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};

// GET SINGLE
exports.getProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json({ product });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};

// UPDATE
exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json({
      message: "Product updated",
      product,
    });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};

// DELETE
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json({
      message: "Product deleted",
    });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};