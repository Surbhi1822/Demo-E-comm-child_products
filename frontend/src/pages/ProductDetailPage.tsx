import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchProduct } from '../services/productService';
import Loader from '../components/Loader';
import AddToCartButton from '../components/AddToCartButton';
import '../styles/product.css';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    if (id) fetchProduct(id).then(setProduct).catch(() => setError('Product not found')).finally(() => setLoading(false));
  }, [id]);
  if (loading) return <Loader />;
  if (error || !product) return <div className="error">{error || 'Product not found'}</div>;
  const [imgError, setImgError] = useState(false);
  const imgSrc = product.images && product.images[0] ? product.images[0] : '';
  const fallbackImg = 'https://via.placeholder.com/800x800/ff69b4/ffffff?text=' + encodeURIComponent(product.title);
  
  return (
    <div className="product-detail fade-in">
      <img 
        src={imgError ? fallbackImg : imgSrc} 
        alt={product.title} 
        className="product-img-lg"
        onError={() => setImgError(true)}
      />
      <h2>{product.title}</h2>
      <p className="product-desc">{product.description}</p>
      <div className="product-detail-buy">
        <span className="product-price">₹{product.price}</span>
        {product.stock > 0 ? (
          <AddToCartButton product={product} />
        ) : (<span className="out-of-stock">Out of Stock</span>)}
      </div>
    </div>
  );
};
export default ProductDetailPage;
