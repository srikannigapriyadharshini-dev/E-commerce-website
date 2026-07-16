const express=require('express');
const { createOrder, getOrders, updateOrderStatus } = require('../controllers/orderController');
const router=express.Router();

router.route('/orders').get(getOrders).post(createOrder);
router.route('/orders/:id').put(updateOrderStatus);

module.exports =router;  
