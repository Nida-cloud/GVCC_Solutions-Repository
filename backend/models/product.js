const db = require('./db');

const Product = {
  getAll: async ({ search = '', category = '', limit = 5, offset = 0 }) => {
    let sql = 'SELECT * FROM products WHERE name LIKE ?';
    const params = [`%${search}%`];
    if (category) {
      sql += ' AND category = ?';
      params.push(category);
    }
    sql += ' LIMIT ? OFFSET ?';
    params.push(Number(limit), Number(offset));
    return db.query(sql, params);
  },
  count: async ({ search = '', category = '' }) => {
    let sql = 'SELECT COUNT(*) as total FROM products WHERE name LIKE ?';
    const params = [`%${search}%`];
    if (category) params.push(category);
    return db.query(sql, params);
  },
};

module.exports = Product;
