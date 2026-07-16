const mongoose = require('mongoose');
const orderSchema=new mongoose.Schema({
    cartItems: Array,
    amount: String,
    status: String,
    userEmail: String,
    shippingAddress: String,
    paymentMethod: String,
    createdAt:{ type: Date, default: Date.now }
});

const orderModel=mongoose.model('Order', orderSchema);

module.exports = orderModel;