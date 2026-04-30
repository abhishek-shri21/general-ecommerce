import { getProductById } from '../../data/products';
import AddToCartButton from '../../../components/AddToCartButton';
import Link from 'next/link';

export default async function ProductDetailPage({ params }) {
  const resolvedParams = await params;
  const product = getProductById(resolvedParams.id);

  if (!product) {
    return (
      <div className="container" style={{ padding: '4rem 1.5rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Product Not Found</h1>
        <Link href="/products" className="btn btn-primary">Back to Products</Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '4rem 1.5rem' }}>
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Product Image */}
        <div style={{ flex: '1 1 50%' }}>
          <div className="card" style={{ padding: '1rem', background: 'var(--surface-color)' }}>
            <img 
              src={product.image} 
              alt={product.title} 
              style={{ width: '100%', height: 'auto', borderRadius: 'var(--radius-md)', objectFit: 'cover' }} 
            />
          </div>
        </div>

        {/* Product Details */}
        <div style={{ flex: '1 1 50%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <Link href={`/products?category=${product.category}`} style={{ color: 'var(--primary-color)', fontWeight: '600', marginBottom: '0.5rem', display: 'inline-block' }}>
            {product.category}
          </Link>
          <h1 style={{ fontSize: '3rem', fontWeight: 'bold', lineHeight: 1.1, marginBottom: '1rem' }}>
            {product.title}
          </h1>
          
          <div className="flex items-center gap-2" style={{ marginBottom: '1.5rem' }}>
            <span style={{ color: '#fbbf24', fontSize: '1.25rem' }}>★</span>
            <span style={{ fontWeight: '600' }}>{product.rating}</span>
          </div>

          <p className="text-gradient" style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '2rem' }}>
            ${product.price.toFixed(2)}
          </p>

          <p style={{ fontSize: '1.125rem', color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '3rem' }}>
            {product.description}
          </p>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <AddToCartButton product={product} size="lg" />
          </div>
        </div>
      </div>
    </div>
  );
}
