import Link from 'next/link';
import ProductCard from '../components/ProductCard';
import { getTrendingProducts } from './data/products';

export default function Home() {
  const trendingProducts = getTrendingProducts();

  return (
    <div>
      {/* Hero Section */}
      <section style={{ 
        minHeight: '70vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))',
        color: 'white',
        textAlign: 'center',
        padding: '0 1.5rem',
        clipPath: 'polygon(0 0, 100% 0, 100% 90%, 0 100%)',
        marginBottom: '4rem'
      }}>
        <div style={{ maxWidth: '800px' }}>
          <h1 style={{ fontSize: '3.5rem', fontWeight: 'bold', marginBottom: '1rem', color: 'white' }}>
            Elevate Your Lifestyle
          </h1>
          <p style={{ fontSize: '1.25rem', marginBottom: '2rem', opacity: 0.9 }}>
            Discover the finest selection of premium clothing, cutting-edge electronics, and modern home essentials all in one place.
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/products?category=Clothing">
              <button className="btn" style={{ backgroundColor: 'white', color: 'var(--primary-color)' }}>Shop Clothing</button>
            </Link>
            <Link href="/products?category=Electronics">
              <button className="btn" style={{ backgroundColor: 'transparent', border: '2px solid white', color: 'white' }}>Shop Tech</button>
            </Link>
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="container">
        <div className="flex justify-between items-center" style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Trending Now</h2>
          <Link href="/products" className="text-gradient" style={{ fontWeight: '600' }}>
            View All →
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {trendingProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
