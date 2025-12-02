import React from 'react';
import { useCart } from '../contexts/CartContext';
import '../styles/product.css';

const AddToCartButton: React.FC<{ product: any }> = ({ product }) => {
  const { addToCart } = useCart();
  const handleAdd = () => {
    addToCart(product._id, 1);
  };
  return (
    <button className="add-to-cart-btn" onClick={handleAdd} aria-label="Add to cart">
      Add to Cart
    </button>
  );
};
export default AddToCartButton;
