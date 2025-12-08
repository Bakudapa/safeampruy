const db = require('../config/db');

const Order = {
  // legacy single-item create (kept for compatibility)
  create: async ({ name, phone, productId, quantity, note }) => {
    const res = await db.query(
      `INSERT INTO orders (name, phone, product_id, quantity, note) VALUES ($1,$2,$3,$4,$5) RETURNING *`,
      [name, phone, productId, quantity, note]
    );
    return res.rows[0];
  },

  // Create an order from a cart (array of { productId, quantity, priceType })
  createFromCart: async ({ name, phone, cart, note }) => {
    // cart: [{ productId, quantity, priceType }] priceType: 'full'|'mix'
    const client = await db.pool.connect();
    try {
      await client.query('BEGIN');

      const orderRes = await client.query(
        `INSERT INTO orders (name, phone, note) VALUES ($1,$2,$3) RETURNING *`,
        [name, phone, note]
      );
      const order = orderRes.rows[0];

      let total = 0;
      const items = [];

      for (const item of cart) {
        const { productId, quantity, priceType } = item;
        const prodRes = await client.query('SELECT id, name, price_full, price_mix, is_available FROM products WHERE id = $1', [productId]);
        const product = prodRes.rows[0];
        if (!product) throw new Error(`Product not found: ${productId}`);
        if (product.is_available === false) throw new Error(`Product not available: ${productId}`);

        const unit_price = priceType === 'mix' ? product.price_mix : product.price_full;
        if (unit_price == null) throw new Error(`Price not available for product ${productId} (${priceType})`);

        const subtotal = unit_price * quantity;
        total += subtotal;

        const insertItem = await client.query(
          `INSERT INTO order_items (order_id, product_id, quantity, unit_price, price_type, subtotal) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
          [order.id, productId, quantity, unit_price, priceType, subtotal]
        );
        items.push(insertItem.rows[0]);
      }

      await client.query('UPDATE orders SET total_amount = $1 WHERE id = $2', [total, order.id]);

      await client.query('COMMIT');

      return { order: { ...order, total_amount: total }, items };
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  },

  getAllWithProduct: async () => {
    const res = await db.query(
      `SELECT o.id, o.name, o.phone, o.total_amount, o.status, o.note, o.created_at
       FROM orders o
       ORDER BY o.created_at DESC`
    );
    return res.rows;
  }
};

module.exports = Order;
