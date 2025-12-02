import React, { useEffect, useState } from 'react';
import { fetchProducts } from '../services/productService';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import '../styles/product.css';

const HomePage: React.FC = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    fetchProducts()
      .then((data) => {
        console.log('Products fetched:', data);
        setProducts(data || []);
      })
      .catch((e) => {
        console.error('Error fetching products:', e);
        setError(`Could not load products: ${e.message || 'Unknown error'}`);
      })
      .finally(() => setLoading(false));
  }, []);
  if (loading) return <Loader />;
  if (error) return <div className="error" style={{padding:'2em',textAlign:'center'}}>{error}</div>;
  if (products.length === 0) return <div style={{padding:'2em',textAlign:'center'}}>No products available.</div>;
  return (
    <main className="product-list">
      {products.map(p => <ProductCard key={p._id} product={p} />)}
    </main>
  );
};
export default HomePage;
