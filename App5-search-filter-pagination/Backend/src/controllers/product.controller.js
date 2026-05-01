const Product = require("../models/product.model");

exports.getProducts = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 2;
    const skip = (page - 1) * limit;

    let query = {};

    // 🔍 SEARCH (title + description)
    if (req.query.search) {
      query.$or = [
        {
          title: {
            $regex: req.query.search,
            $options: "i",
          },
        },
        {
          description: {
            $regex: req.query.search,
            $options: "i",
          },
        },
      ];
    }

    // 🎯 CATEGORY
    if (req.query.category) {
      query.category = req.query.category;
    }

    // 💰 PRICE RANGE
    if (req.query.price) {
      query.price = {};

      if (req.query.price.gte) {
        query.price.$gte = Number(req.query.price.gte);
      }

      if (req.query.price.lte) {
        query.price.$lte = Number(req.query.price.lte);
      }
    }

    // ↕ SORTING
    let sort = "-createdAt"; // default latest

    if (req.query.sort) {
      sort = req.query.sort;
    }

    const products = await Product.find(query)
      .sort(sort)
      .skip(skip)
      .limit(limit);

    const total = await Product.countDocuments(query);

    res.json({
      total,
      page,
      pages: Math.ceil(total / limit),
      products,
    });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};