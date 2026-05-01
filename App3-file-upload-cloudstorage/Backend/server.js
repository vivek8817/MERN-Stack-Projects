require('dotenv').config();
const app = require('./app');
const connectDb = require('./src/configs/db');


connectDb();



app.listen(3000, () => {
    console.log("Server chal raha hai on Post 3000");
})







