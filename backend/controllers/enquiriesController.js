const Enquiry = require('../models/enquiry');

async function createEnquiry(req, res) {
  try {
    const { product_id, name, email, phone, message } = req.body;

    if (!product_id || !name || !email || !message) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    await Enquiry.create({ product_id, name, email, phone, message });

    res.status(201).json({ message: 'Enquiry submitted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to submit enquiry' });
  }
}

async function getEnquiries(req, res) {
  try {
    const [enquiries] = await Enquiry.getAll();
    res.json(enquiries);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch enquiries' });
  }
}

module.exports = { createEnquiry, getEnquiries };
