const Order = require('../models/Order');
const Product = require('../models/Product');

exports.createOrder = async (req, res, next) => {
  try {
    const { name, phone, productId, quantity, note } = req.body;
    // basic checks
    if (!name || !phone || !productId || !quantity) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

    const order = new Order({ name, phone, productId, quantity, note });
    await order.save();
    res.status(201).json({ success: true, data: order });
  } catch (err) {
    next(err);
  }
};

exports.getAllOrders = async (req, res, next) => {
  try {
    const orders = await Order.find().populate('productId', 'name price image');
    res.json({ success: true, data: orders });
  } catch (err) {
    next(err);
  }
};
