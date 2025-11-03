import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from './ProductCard';
import './CategoryFilter.css';

function Clothes() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Extract unique categories from products
  const categories = useMemo(() => {
    const cats = ['all', ...new Set(products.clothes.map(p => p.subcategory || 'other'))];
    return cats;
  }, []);

  // Filter products by category
  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'all') {
      return products.clothes;
    }
    return products.clothes.filter(p => (p.subcategory || 'other') === selectedCategory);
  }, [selectedCategory]);

  return (
    <>
      <div className="category-header">
        <button onClick={() => navigate(-1)} className="back-btn">
          <span className="back-icon">←</span>
        </button>
        <div className="category-title-section">
          <h1>Clothes</h1>
          <p>Sustainable fashion made with organic fabrics and ethical production.</p>
        </div>
      </div>
      
      <div className="category-filters">
        {categories.map(cat => (
          <button
            key={cat}
            className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>
      
      <section className="columns">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>
    </>
  );
}

export default Clothes;