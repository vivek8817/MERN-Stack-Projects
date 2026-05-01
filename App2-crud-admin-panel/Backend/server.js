require("dotenv").config();
const connectDB = require("./src/configs/db");

const app = require("./src/app");

connectDB();



app.listen(3000, () => {
  console.log('Server chal raha hai on port 3000');
});