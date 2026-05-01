const mongoose = require("mongoose");
const Product = require("../models/product.model");
require("dotenv").config();

const connectDB = require("./db");

const seedProducts = async () => {
  await connectDB();

  await Product.deleteMany();

  await Product.insertMany([
    {
      title: "iPhone 14",
      description: "Apple smartphone",
      price: 1000,
      category: "electronics",
      rating: 4.5,
      inStock: true,
    },
    {
      title: "Samsung Galaxy",
      description: "Android smartphone",
      price: 800,
      category: "electronics",
      rating: 4.2,
      inStock: true,
    },
    {
      title: "Nike Shoes",
      description: "Running shoes",
      price: 150,
      category: "fashion",
      rating: 4.0,
      inStock: true,
    },
    {
      title: "Laptop",
      description: "Work laptop",
      price: 1200,
      category: "electronics",
      rating: 4.7,
      inStock: false,
    },
  ]);

  console.log("Data seeded");
  process.exit();
};

seedProducts();