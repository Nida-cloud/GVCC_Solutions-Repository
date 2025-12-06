// src/components/ProductList.js
import React, { useEffect, useState } from 'react';
import ProductCard from './ProductCard';
import { fetchProducts } from '../services/api';

export default function ProductList({ onSelectProduct }) {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 5;

  const loadProducts = async () => {
    try {
      const params = { search, category, page, limit };
      const res = await fetchProducts(params);
      setProducts(res.data.products || res.data); // depending on backend response
      setTotalPages(res.data.pagination?.totalPages || 1);
    } catch (error) {
      console.error('Failed to load products:', error);
    }
  };

  useEffect(() => {
    loadProducts();
  }, [search, category, page]);

  return (
    <div style={{ padding: '16px' }}>
      <h2>Product List</h2>

      <div style={{ marginBottom: '16px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="Search by name..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ padding: '8px', flexGrow: 1 }}
        />

        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
          style={{ padding: '8px' }}
        >
          <option value="">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Footwear">Footwear</option>
          <option value="Home Appliances">Home Appliances</option>
          <option value="Fitness">Fitness</option>
          <option value="Accessories">Accessories</option>
        </select>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
        {products.length === 0 ? (
          <p>No products found.</p>
        ) : (
          products.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onViewDetails={onSelectProduct}
            />
          ))
        )}
      </div>

      {/* Pagination Controls */}
      <div style={{ marginTop: '16px', textAlign: 'center' }}>
        <button
          disabled={page <= 1}
          onClick={() => setPage(p => p - 1)}
          style={{ marginRight: '8px', padding: '8px 16px' }}
        >
          Prev
        </button>
        <span>Page {page} of {totalPages}</span>
        <button
          disabled={page >= totalPages}
          onClick={() => setPage(p => p + 1)}
          style={{ marginLeft: '8px', padding: '8px 16px' }}
        >
          Next
        </button>
      </div>
    </div>
  );
}
