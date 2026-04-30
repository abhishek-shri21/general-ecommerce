import ProductCard from '../../components/ProductCard';
import { products, getProductsByCategory } from '../data/products';
import Link from 'next/link';

export default async function ProductsPage({ searchParams }) {
  const params = await searchParams;
  const category = params?.category;

  const displayProducts = category 
    ? getProductsByCategory(category)
    : products;

  return (
    <div className="container" style={{ padding: '2rem 1.5rem' }}>
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Sidebar Filters */}
        <aside style={{ width: '100%', maxWidth: '250px' }}>
          <div className="card" style={{ padding: '1.5rem', position: 'sticky', top: '100px' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem' }}>Categories</h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li>
                <Link href="/products" style={{ fontWeight: !category ? 'bold' : 'normal', color: !category ? 'var(--primary-color)' : 'var(--text-secondary)' }}>
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/products?category=Clothing" style={{ fontWeight: category === 'Clothing' ? 'bold' : 'normal', color: category === 'Clothing' ? 'var(--primary-color)' : 'var(--text-secondary)' }}>
                  Clothing
                </Link>
              </li>
              <li>
                <Link href="/products?category=Electronics" style={{ fontWeight: category === 'Electronics' ? 'bold' : 'normal', color: category === 'Electronics' ? 'var(--primary-color)' : 'var(--text-secondary)' }}>
                  Electronics
                </Link>
              </li>
              <li>
                <Link href="/products?category=Home" style={{ fontWeight: category === 'Home' ? 'bold' : 'normal', color: category === 'Home' ? 'var(--primary-color)' : 'var(--text-secondary)' }}>
                  Home & Garden
                </Link>
              </li>
            </ul>
          </div>
        </aside>

        {/* Product Grid */}
        <div style={{ flexGrow: 1 }}>
          <div style={{ marginBottom: '2rem' }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>
              {category ? `${category}` : 'All Products'}
            </h1>
            <p style={{ color: 'var(--text-secondary)' }}>
              Showing {displayProducts.length} results
            </p>
          </div>

          {displayProducts.length === 0 ? (
            <div className="card" style={{ padding: '3rem', textAlign: 'center' }}>
              <h3 style={{ fontSize: '1.5rem', color: 'var(--text-secondary)' }}>No products found in this category.</h3>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
