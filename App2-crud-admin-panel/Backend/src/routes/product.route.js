const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware");
const roleMiddleware = require("../middleware/role.middleware");

const {
  createProduct,
  getProducts,
  getProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/product.controller");

// CRUD routes
// CREATE(only admin)
router.post("/", authMiddleware, roleMiddleware("admin"), createProduct);
// READ(all users)
router.get("/", authMiddleware, getProducts);
// READ(single user)
router.get("/:id", authMiddleware, getProduct);
// UPDATE(only admin)
router.patch("/:id", authMiddleware, updateProduct);
// DELETE(only admin)
router.delete("/:id", authMiddleware, deleteProduct);

module.exports = router;