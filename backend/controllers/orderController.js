const Order = require('../models/Order');
const Product = require('../models/Product');

exports.createOrder = async (req, res, next) => {
  try {
    const { name, phone, productId, quantity, note } = req.body;
    if (!name || !phone || !productId || !quantity) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }

    const product = await Product.getById(productId);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

    const order = await Order.create({ name, phone, productId, quantity, note });
    res.status(201).json({ success: true, data: order });
  } catch (err) {
    next(err);
  }
};

// Create order from cart (multi-item) and return WA url/template
exports.checkout = async (req, res, next) => {
  try {
    const { name, phone, cart, note } = req.body;
    if (!name || !phone || !cart || !Array.isArray(cart) || cart.length === 0) {
      return res.status(400).json({ success: false, message: 'Missing required fields or cart empty' });
    }

    const result = await Order.createFromCart({ name, phone, cart, note });

    // Build WA message if MERCHANT_PHONE is set
    const merchant = process.env.MERCHANT_PHONE;
    const lines = [];
    lines.push('Halo, saya ingin memesan:');
    for (const it of result.items) {
      // fetch product name
      const prod = await Product.getById(it.product_id);
      const label = it.price_type === 'mix' ? 'Mix' : 'Full';
      lines.push(`- ${prod.name} (${label}) x${it.quantity} — Rp${it.subtotal}`);
    }
    lines.push(`Total: Rp${result.order.total_amount}`);
    lines.push(`Nama: ${name}`);
    if (note) lines.push(`Catatan: ${note}`);

    const message = encodeURIComponent(lines.join('\n'));
    let waUrl = null;
    if (merchant) {
      const phone = merchant.replace(/[^0-9+]/g, '');
      waUrl = `https://wa.me/${phone}?text=${message}`;
    }

    res.status(201).json({ success: true, data: { order: result.order, items: result.items, waUrl, message: lines.join('\n') } });
  } catch (err) {
    next(err);
  }
};

exports.getAllOrders = async (req, res, next) => {
  try {
    const orders = await Order.getAllWithProduct();
    res.json({ success: true, data: orders });
  } catch (err) {
    next(err);
  }
};
