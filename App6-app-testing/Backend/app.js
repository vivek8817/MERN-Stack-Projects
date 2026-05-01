const express = require("express");
const authRoute = require("./src/routes/authRoute");
const postRoute = require("./src/routes/postRoute");
const protectedRoute = require("./src/routes/protectedRoutes");

const app = express();

app.use(express.json());

app.use("/api/auth", authRoute);
app.use("/api/posts", postRoute);
app.use("/api", protectedRoute);

app.get("/api/health", (req, res) => {
  res.status(200).json({ message: "OK" });
});

module.exports = app;