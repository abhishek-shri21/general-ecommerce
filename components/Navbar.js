"use client";

import Link from 'next/link';
import { useCart } from '../app/context/CartContext';

export default function Navbar() {
  const { cartCount } = useCart();

  return (
    <nav className="glass" style={{ position: 'sticky', top: 0, zIndex: 50 }}>
      <div className="container flex justify-between items-center" style={{ height: '80px' }}>
        <Link href="/">
          <span className="text-gradient" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
            GeneralStore
          </span>
        </Link>
        
        <div className="flex gap-6 items-center" style={{ fontWeight: '500' }}>
          <Link href="/products?category=Clothing">Clothing</Link>
          <Link href="/products?category=Electronics">Electronics</Link>
          <Link href="/products?category=Home">Home</Link>
          
          <Link href="/cart">
            <button className="btn btn-primary" style={{ padding: '0.5rem 1rem', display: 'flex', gap: '0.5rem' }}>
              <span>Cart</span>
              {cartCount > 0 && <span className="badge">{cartCount}</span>}
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
