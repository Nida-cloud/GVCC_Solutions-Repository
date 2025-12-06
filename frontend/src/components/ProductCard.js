import React from 'react';
import PropTypes from 'prop-types';

export default function ProductCard({ product, onViewDetails }) {
  return (
    <div
      style={{
        border: '1px solid #ccc',
        borderRadius: '8px',
        padding: '16px',
        margin: '12px',
        maxWidth: '250px',
        textAlign: 'center',
        boxShadow: '2px 2px 8px rgba(0,0,0,0.1)',
      }}
    >
      <img
        src={product.image_url || 'https://via.placeholder.com/150'}
        alt={product.name}
        style={{ width: '150px', height: '150px', objectFit: 'cover', marginBottom: '8px' }}
      />
      <h3 style={{ margin: '8px 0' }}>{product.name}</h3>
      <p style={{ fontSize: '0.9rem', color: '#555' }}>{product.short_desc}</p>
      <p style={{ fontWeight: 'bold', margin: '8px 0' }}>${product.price.toFixed(2)}</p>
      <button
        onClick={() => onViewDetails(product)}
        style={{
          backgroundColor: '#007BFF',
          color: 'white',
          border: 'none',
          padding: '8px 16px',
          borderRadius: '4px',
          cursor: 'pointer',
        }}
      >
        View Details
      </button>
    </div>
  );
}

// Type checking for props
ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    short_desc: PropTypes.string,
    long_desc: PropTypes.string,
    price: PropTypes.number.isRequired,
    image_url: PropTypes.string,
  }).isRequired,
  onViewDetails: PropTypes.func.isRequired,
};
