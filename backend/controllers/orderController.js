const orderModel = require('../models/orderModel');

exports.getOrders = async (req, res) => {
  const { userEmail } = req.query;
  const query = userEmail ? { userEmail } : {};

  const orders = await orderModel.find(query).sort({ createdAt: -1 });

  res.json({
    success: true,
    orders
  });
};

exports.createOrder = async (req, res) => {
  const payload = Array.isArray(req.body) ? { cartItems: req.body } : req.body;
  const { cartItems, userEmail, shippingAddress, paymentMethod, amount: providedAmount } = payload;

  const items = Array.isArray(cartItems) ? cartItems : [];

  if (items.length === 0) {
    return res.status(400).json({ success: false, message: 'Cart is empty' });
  }

  const subtotal = items.reduce(
    (acc, item) => acc + Number(item?.product?.price || 0) * Number(item?.qty || 0),
    0
  );
  const amount = Number(providedAmount || subtotal).toFixed(2);
  const status = 'Processing';

  const order = await orderModel.create({
    cartItems: items,
    amount,
    status,
    userEmail,
    shippingAddress,
    paymentMethod
  });

  res.status(201).json({
    success: true,
    order
  });
};

exports.updateOrderStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const order = await orderModel.findByIdAndUpdate(id, { status }, { new: true });

  if (!order) {
    return res.status(404).json({ success: false, message: 'Order not found' });
  }

  res.json({ success: true, order });
};
