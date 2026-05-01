let posts = require("../models/posts.model");

// CREATE
exports.createPost = (req, res) => {
  const newPost = {
    id: Date.now().toString(),
    title: req.body.title,
  };

  posts.push(newPost);

  res.status(201).json(newPost);
};

// GET
exports.getPosts = (req, res) => {
  res.json(posts);
};

// UPDATE
exports.updatePost = (req, res) => {
  const post = posts.find((p) => p.id === req.params.id);

  if (!post) {
    return res.status(404).json({ message: "Not found" });
  }

  post.title = req.body.title;

  res.json(post);
};

// DELETE
exports.deletePost = (req, res) => {
  posts = posts.filter((p) => p.id !== req.params.id);

  res.json({ message: "Deleted" });
};