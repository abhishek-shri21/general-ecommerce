"use client";

import Link from 'next/link';
import { useCart } from '../app/context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="card flex flex-col" style={{ height: '100%' }}>
      <Link href={`/products/${product.id}`} style={{ display: 'block', flexGrow: 1 }}>
        <div className="card-img-wrapper">
          <img src={product.image} alt={product.title} className="card-img" />
        </div>
        <div className="card-content">
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
            {product.category}
          </p>
          <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '0.5rem' }}>
            {product.title}
          </h3>
          <p className="text-gradient" style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>
            ${product.price.toFixed(2)}
          </p>
        </div>
      </Link>
      
      <div style={{ padding: '0 1.5rem 1.5rem' }}>
        <button 
          className="btn btn-outline" 
          style={{ width: '100%' }}
          onClick={(e) => {
            e.preventDefault();
            addToCart(product);
          }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
