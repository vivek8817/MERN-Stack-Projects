const express = require('express');
const authRoutes = require('./routes/auth.route');
const userRoutes = require('./routes/user.route');
const cors = require('cors');
const cookieParser = require('cookie-parser');


const app = express();
app.use(express.json());
app.use(cookieParser());

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}))

app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);

module.exports = app;