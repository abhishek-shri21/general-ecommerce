"use client";

import { useCart } from '../context/CartContext';
import Link from 'next/link';

export default function CartPage() {
  const { cart, removeFromCart, clearCart } = useCart();

  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="container" style={{ padding: '4rem 1.5rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>Your Cart is Empty</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Looks like you haven't added anything yet.</p>
        <Link href="/products">
          <button className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>Start Shopping</button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '4rem 1.5rem' }}>
      <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '2rem' }}>Shopping Cart</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items List */}
        <div style={{ flexGrow: 1 }}>
          <div className="card" style={{ padding: '1.5rem' }}>
            <div className="flex flex-col gap-4">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-4 items-center" style={{ paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
                  <img src={item.image} alt={item.title} style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: 'var(--radius-md)' }} />
                  
                  <div style={{ flexGrow: 1 }}>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: 'bold' }}>{item.title}</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>Qty: {item.quantity}</p>
                    <p className="text-gradient" style={{ fontWeight: 'bold', marginTop: '0.5rem' }}>
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>

                  <button 
                    className="btn btn-outline" 
                    style={{ padding: '0.5rem 1rem', borderColor: 'var(--secondary-color)', color: 'var(--secondary-color)' }}
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div style={{ marginTop: '2rem', textAlign: 'right' }}>
              <button 
                className="btn" 
                style={{ color: 'var(--text-secondary)', textDecoration: 'underline' }}
                onClick={clearCart}
              >
                Clear Entire Cart
              </button>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <aside style={{ width: '100%', maxWidth: '350px' }}>
          <div className="card" style={{ padding: '2rem', position: 'sticky', top: '100px' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Order Summary</h2>
            
            <div className="flex justify-between" style={{ marginBottom: '1rem', fontSize: '1.125rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Subtotal</span>
              <span style={{ fontWeight: '600' }}>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between" style={{ marginBottom: '1.5rem', fontSize: '1.125rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Shipping</span>
              <span style={{ fontWeight: '600' }}>Free</span>
            </div>

            <div className="flex justify-between" style={{ paddingTop: '1.5rem', borderTop: '2px solid var(--border-color)', marginBottom: '2rem', fontSize: '1.25rem', fontWeight: 'bold' }}>
              <span>Total</span>
              <span className="text-gradient">${subtotal.toFixed(2)}</span>
            </div>

            <button className="btn btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '1.125rem' }}>
              Proceed to Checkout
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
