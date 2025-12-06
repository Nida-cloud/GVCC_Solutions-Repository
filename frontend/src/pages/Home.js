import React, { useState } from 'react';
import ProductList from '../components/ProductList';
import ProductDetails from '../components/ProductDetails';

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleSelectProduct = (product) => {
    setSelectedProduct(product);
  };

  const handleCloseDetails = () => {
    setSelectedProduct(null);
  };

  return (
    <div>
      <header style={{ textAlign: 'center', padding: '16px', backgroundColor: '#f5f5f5' }}>
        <h1>Product Showcase & Enquiry</h1>
        <p>Browse our products and submit enquiries directly!</p>
      </header>

      <main style={{ padding: '16px' }}>
        <ProductList onSelectProduct={handleSelectProduct} />
      </main>

      {selectedProduct && (
        <ProductDetails product={selectedProduct} onClose={handleCloseDetails} />
      )}

      <footer style={{ textAlign: 'center', padding: '16px', marginTop: '24px', backgroundColor: '#f5f5f5' }}>
        <p>&copy; {new Date().getFullYear()} Product Showcase App</p>
      </footer>
    </div>
  );
}
