const db = require('../config/db');

const Contact = {
  create: async ({ name, email, message }) => {
    const res = await db.query(
      `INSERT INTO contacts (name, email, message) VALUES ($1,$2,$3) RETURNING *`,
      [name, email, message]
    );
    return res.rows[0];
  },

  getAll: async () => {
    const res = await db.query('SELECT id, name, email, message, created_at FROM contacts ORDER BY id');
    return res.rows;
  }
};

module.exports = Contact;
