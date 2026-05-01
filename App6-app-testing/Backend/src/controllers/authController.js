const users = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// REGISTER
exports.register = async (req, res) => {
  const { email, password } = req.body;

  const existing = users.find((u) => u.email === email);

  if (existing) {
    return res.status(409).json({ message: "User exists" });
  }

  const hash = await bcrypt.hash(password, 10);

  users.push({ email, password: hash });

  res.status(201).json({ message: "Registered" });
};

// LOGIN
exports.login = async (req, res) => {
  const { email, password } = req.body;

  const user = users.find((u) => u.email === email);

  if (!user) {
    return res.status(401).json({ message: "Invalid" });
  }

  const match = await bcrypt.compare(password, user.password);

  if (!match) {
    return res.status(401).json({ message: "Invalid" });
  }

  const token = jwt.sign({ email }, "secret");

  res.json({ token });
};