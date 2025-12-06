const db = require('./db');

const Enquiry = {
  create: async ({ product_id, name, email, phone, message }) => {
    const sql = `INSERT INTO enquiries (product_id, name, email, phone, message) VALUES (?, ?, ?, ?, ?)`;
    return db.query(sql, [product_id, name, email, phone || null, message]);
  },
  getAll: async () => {
    return db.query(`SELECT * FROM enquiries ORDER BY created_at DESC`);
  },
};

module.exports = Enquiry;
