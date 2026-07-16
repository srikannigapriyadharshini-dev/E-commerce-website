const express = require('express');
const app = express();
const dotenv=require('dotenv');
const path =require('path');
const cors =require('cors')
dotenv.config({path: path.join(__dirname,'config','config.env')})
const connectDatabase=require('./config/connectDatabase');
const products = require('./routes/product');
const orders =require('./routes/order');
const users = require('./routes/user');

connectDatabase();
app.use(express.json());
app.use(cors());
app.use('/images', express.static(path.join(__dirname, '../frontend/public/images')));
app.use('/api/v1/',products);
app.use('/api/v1/',orders);
app.use('/api/v1/',users);

app.listen(process.env.PORT,()=>{
    console.log(`Server listening to port ${process.env.PORT} in ${process.env.NODE_ENV}`)
});