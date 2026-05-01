const Post = require("../models/Posts.model");

// CREATE
exports.createPost = async (req, res) => {
  const post = await Post.create(req.body);
  res.json(post);
};

// GET ALL
exports.getPosts = async (req, res) => {
  const posts = await Post.find();
  res.json(posts);
};

// UPDATE
exports.updatePost = async (req, res) => {
  const post = await Post.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(post);
};

// DELETE
exports.deletePost = async (req, res) => {
  await Post.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};