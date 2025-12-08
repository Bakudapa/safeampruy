const db = require('../config/db');

const Product = {
  getAll: async () => {
    const res = await db.query(
      `SELECT id, name, description, price_full, price_mix, ingredients, benefits, image_url, category, is_available, created_at, updated_at FROM products ORDER BY created_at DESC`
    );
    return res.rows;
  },

  getById: async (id) => {
    const res = await db.query('SELECT id, name, description, price_full, price_mix, ingredients, benefits, image_url, category, is_available, created_at, updated_at FROM products WHERE id = $1', [id]);
    return res.rows[0];
  },

  create: async ({ name, description, price_full, price_mix, ingredients, benefits, image_url, category, is_available }) => {
    const res = await db.query(
      `INSERT INTO products (name, description, price_full, price_mix, ingredients, benefits, image_url, category, is_available) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
      [name, description, price_full, price_mix, ingredients, benefits, image_url, category, is_available]
    );
    return res.rows[0];
  },

  update: async (id, updates) => {
    const keys = Object.keys(updates);
    if (!keys.length) return null;
    const setClauses = keys.map((k, i) => `${k} = $${i + 2}`).join(', ');
    const values = keys.map((k) => updates[k]);
    const res = await db.query(
      `UPDATE products SET ${setClauses}, updated_at = NOW() WHERE id = $1 RETURNING *`,
      [id, ...values]
    );
    return res.rows[0];
  },

  delete: async (id) => {
    const res = await db.query('DELETE FROM products WHERE id = $1 RETURNING *', [id]);
    return res.rows[0];
  }
};

module.exports = Product;
