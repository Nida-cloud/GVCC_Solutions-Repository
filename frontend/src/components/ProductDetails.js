import React from 'react';
import PropTypes from 'prop-types';
import EnquiryForm from './EnquiryForm';

export default function ProductDetails({ product, onClose }) {
  if (!product) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        backgroundColor: 'rgba(0,0,0,0.6)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000,
        overflowY: 'auto',
      }}
    >
      <div
        style={{
          backgroundColor: 'white',
          borderRadius: '8px',
          padding: '24px',
          maxWidth: '600px',
          width: '90%',
          position: 'relative',
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            background: 'red',
            color: 'white',
            border: 'none',
            padding: '6px 12px',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          X
        </button>

        <h2>{product.name}</h2>
        <img
          src={product.image_url || 'https://via.placeholder.com/300'}
          alt={product.name}
          style={{ width: '100%', maxHeight: '300px', objectFit: 'cover', marginBottom: '16px' }}
        />
        <p><strong>Category:</strong> {product.category}</p>
        <p>{product.long_desc}</p>
        <p style={{ fontWeight: 'bold' }}>Price: ${product.price.toFixed(2)}</p>

        <hr style={{ margin: '16px 0' }} />

        <h3>Submit an Enquiry</h3>
        <EnquiryForm productId={product.id} onClose={onClose} />
      </div>
    </div>
  );
}

ProductDetails.propTypes = {
  product: PropTypes.object.isRequired,
  onClose: PropTypes.func.isRequired,
};
