const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/auth.middleware");
const roleMiddleware = require("../middlewares/role.middleware");

// only admin
router.get(
  "/admin",
  authMiddleware,
  roleMiddleware("admin"),
  (req, res) => {
    res.json({ message: "Admin access" });
  }
);

// admin + editor
router.get(
  "/edit",
  authMiddleware,
  roleMiddleware("admin", "editor"),
  (req, res) => {
    res.json({ message: "Editor or Admin access" });
  }
);

// all logged-in users
router.get("/view", authMiddleware, (req, res) => {
  res.json({ message: "All users can view" });
});

module.exports = router;