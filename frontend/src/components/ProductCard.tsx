import React from 'react';
import { Link } from 'react-router-dom';
import AddToCartButton from './AddToCartButton';
import '../styles/product.css';

interface ProductCardProps {
  product: {
    _id: string;
    title: string;
    description: string;
    images: string[];
    price: number;
    stock: number;
    category: string;
  };
}
const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [imgError, setImgError] = React.useState(false);
  const imgSrc = product.images && product.images[0] ? product.images[0] : '';
  const fallbackImg = 'https://via.placeholder.com/400x400/ff69b4/ffffff?text=' + encodeURIComponent(product.title);
  
  return (
    <div className="product-card fade-in">
      <Link to={`/product/${product._id}`}>    
        <img 
          src={imgError ? fallbackImg : imgSrc} 
          alt={product.title} 
          className="product-img"
          onError={() => setImgError(true)}
        />
        <div className="product-title">{product.title}</div>
      </Link>
      <div className="product-info">
        <span className="product-price">₹{product.price}</span>
        {product.stock > 0 ? (
          <AddToCartButton product={product} />
        ) : (
          <span className="out-of-stock">Out of Stock</span>
        )}
      </div>
    </div>
  );
};
export default ProductCard;
