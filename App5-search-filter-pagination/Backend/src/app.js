const express = require("express");
const productRouter = require("./routes/product.routes");
const cors = require('cors');


const app = express();
app.use(express.json());
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));

app.use("/api/products", productRouter);
app.get("/api/health", (req, res) => {
    res.json({ status: "Server is running" });
});

module.exports = app;
