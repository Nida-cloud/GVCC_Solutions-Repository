// src/components/EnquiryForm.js
import React, { useState } from 'react';
import { submitEnquiry } from '../services/api';

export default function EnquiryForm({ productId, onClose }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState(null); // null, 'success', 'error'

  // Basic client-side validation
  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) {
      errs.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      errs.email = 'Email is invalid';
    }
    if (!form.message.trim()) errs.message = 'Message is required';
    return errs;
  };

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    try {
      await submitEnquiry({ product_id: productId, ...form });
      setSubmitStatus('success');
      setForm({ name: '', email: '', phone: '', message: '' });
    } catch (err) {
      setSubmitStatus('error');
    }
  };

  return (
    <div>
      <h3>Enquire about this product</h3>
      <form onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="name">Name*:</label><br />
          <input id="name" name="name" value={form.name} onChange={handleChange} />
          {errors.name && <div style={{ color: 'red' }}>{errors.name}</div>}
        </div>

        <div>
          <label htmlFor="email">Email*:</label><br />
          <input id="email" name="email" value={form.email} onChange={handleChange} />
          {errors.email && <div style={{ color: 'red' }}>{errors.email}</div>}
        </div>

        <div>
          <label htmlFor="phone">Phone:</label><br />
          <input id="phone" name="phone" value={form.phone} onChange={handleChange} />
        </div>

        <div>
          <label htmlFor="message">Message*:</label><br />
          <textarea id="message" name="message" value={form.message} onChange={handleChange} />
          {errors.message && <div style={{ color: 'red' }}>{errors.message}</div>}
        </div>

        <button type="submit">Submit Enquiry</button>
      </form>

      {submitStatus === 'success' && <p style={{ color: 'green' }}>Enquiry sent successfully!</p>}
      {submitStatus === 'error' && <p style={{ color: 'red' }}>Failed to send enquiry. Please try again.</p>}

      <button onClick={onClose}>Close</button>
    </div>
  );
}
