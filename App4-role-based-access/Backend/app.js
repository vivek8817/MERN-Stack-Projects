const express = require("express");
const cors = require('cors');
const cookieParser = require("cookie-parser");
const authRoutes = require("./src/routes/auth.routes");
const testRoutes = require("./src/routes/test.routes");
const postRoutes = require("./src/routes/post.routes");



const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));


app.use("/api/auth", authRoutes);
app.use("/api/test", testRoutes);
app.use("/api/posts", postRoutes);

app.get('/', (req, res) => {
    res.send("Server is running");
});


module.exports = app;