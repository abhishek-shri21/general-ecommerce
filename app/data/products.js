export const products = [
  {
    id: "1",
    title: "Premium Wireless Headphones",
    category: "Electronics",
    price: 299.99,
    description: "Experience crystal-clear audio with our top-of-the-line wireless headphones featuring active noise cancellation.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=1000",
    rating: 4.8,
    isTrending: true,
  },
  {
    id: "2",
    title: "Minimalist Cotton T-Shirt",
    category: "Clothing",
    price: 35.00,
    description: "A super soft, breathable 100% cotton t-shirt designed for everyday comfort and a perfect fit.",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=1000",
    rating: 4.5,
    isTrending: true,
  },
  {
    id: "3",
    title: "Smart Home Security Camera",
    category: "Home",
    price: 129.99,
    description: "Keep your home safe with our 4K ultra HD security camera, featuring night vision and motion alerts.",
    image: "/security_camera.png",
    rating: 4.2,
    isTrending: false,
  },
  {
    id: "4",
    title: "Classic Denim Jacket",
    category: "Clothing",
    price: 89.99,
    description: "A timeless denim jacket that pairs perfectly with almost anything in your wardrobe.",
    image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&q=80&w=1000",
    rating: 4.7,
    isTrending: true,
  },
  {
    id: "5",
    title: "Ultra-Slim 4K Laptop",
    category: "Electronics",
    price: 1499.00,
    description: "Powerful performance meets stunning design. Perfect for creators and professionals on the go.",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=1000",
    rating: 4.9,
    isTrending: true,
  },
  {
    id: "6",
    title: "Ceramic Coffee Mug Set",
    category: "Home",
    price: 24.50,
    description: "Start your morning right with this set of two artisanal ceramic coffee mugs.",
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&q=80&w=1000",
    rating: 4.6,
    isTrending: false,
  },
  {
    id: "7",
    title: "Running Sneakers",
    category: "Clothing",
    price: 120.00,
    description: "Lightweight and highly responsive sneakers designed for optimal running performance.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=1000",
    rating: 4.4,
    isTrending: true,
  },
  {
    id: "8",
    title: "Bluetooth Portable Speaker",
    category: "Electronics",
    price: 59.99,
    description: "Take your music everywhere with this waterproof, rugged, and long-lasting Bluetooth speaker.",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&q=80&w=1000",
    rating: 4.3,
    isTrending: false,
  }
];

export const getProductsByCategory = (category) => {
  return products.filter((p) => p.category.toLowerCase() === category.toLowerCase());
};

export const getTrendingProducts = () => {
  return products.filter((p) => p.isTrending);
};

export const getProductById = (id) => {
  return products.find((p) => p.id === id);
};
