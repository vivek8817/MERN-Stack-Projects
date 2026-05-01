const express = require("express");
const uploadRoutes = require("./src/routes/upload.route");
const cors = require("cors");
const productRoutes = require("./src/routes/product.route");




const app = express();
app.use(express.json());

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
})); 


app.use("/api/upload", uploadRoutes);
app.use("/api/products", productRoutes);



module.exports = app;