const express = require("express");
const cors = require("cors");
const productRoute = require("./routes/product.route");
const cookieParser = require("cookie-parser");
const authRoute = require("./routes/auth.routes");


const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: "http://localhost:5173",  // ✅ allow frontend dev server
  credentials: true                 // ✅ allow cookies/headers
}));


app.use("/api/products", productRoute);
app.use("/api/auth", authRoute);


// test route
app.get("/api/health", (req, res) => {
  res.json({ message: "Server chal raha hai" });
});

module.exports = app;