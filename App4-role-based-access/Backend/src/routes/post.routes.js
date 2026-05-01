const express = require("express");
const router = express.Router();

const {
  createPost,
  getPosts,
  updatePost,
  deletePost,
} = require("../controllers/posts.controller");

const authMiddleware = require("../middlewares/auth.middleware");
const roleMiddleware = require("../middlewares/role.middleware");

// READ → all logged in users
router.get("/", authMiddleware, getPosts);

// CREATE → editor + admin
router.post(
  "/",
  authMiddleware,
  roleMiddleware("editor", "admin"),
  createPost
);

// UPDATE → editor + admin
router.patch(
  "/:id",
  authMiddleware,
  roleMiddleware("editor", "admin"),
  updatePost
);

// DELETE → admin only
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  deletePost
);

module.exports = router;