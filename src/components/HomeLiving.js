import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from './ProductCard';
import './CategoryFilter.css';

function HomeLiving() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = useMemo(() => {
    const cats = ['all', ...new Set(products.homeLiving.map(p => p.subcategory || 'other'))];
    return cats;
  }, []);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'all') {
      return products.homeLiving;
    }
    return products.homeLiving.filter(p => (p.subcategory || 'other') === selectedCategory);
  }, [selectedCategory]);

  return (
    <>
      <div className="category-header">
        <button onClick={() => navigate(-1)} className="back-btn">
          <span className="back-icon">←</span>
        </button>
        <div className="category-title-section">
          <h1>Home & Living</h1>
          <p>Eco-friendly home essentials and décor for a sustainable lifestyle.</p>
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

export default HomeLiving;