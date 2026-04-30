"use client";

import { useCart } from '../app/context/CartContext';

export default function AddToCartButton({ product, size = 'md' }) {
  const { addToCart } = useCart();

  return (
    <button 
      className="btn btn-primary" 
      style={{ padding: size === 'lg' ? '1rem 2rem' : '0.75rem 1.5rem', fontSize: size === 'lg' ? '1.125rem' : '1rem' }}
      onClick={(e) => {
        e.preventDefault();
        addToCart(product);
      }}
    >
      Add to Cart
    </button>
  );
}
