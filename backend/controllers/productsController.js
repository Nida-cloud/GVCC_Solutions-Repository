const Product = require('../models/product');

async function getProducts(req, res) {
  try {
    const { search = '', category = '', page = 1, limit = 5 } = req.query;
    const offset = (page - 1) * limit;

    const [products] = await Product.getAll({ search, category, limit, offset });
    const total = await Product.count({ search, category });

    res.json({
      products,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Database query failed' });
  }
}

module.exports = { getProducts };



