import React from 'react';
import { useCart } from '../contexts/CartContext';
import '../styles/cart.css';

const CheckoutPage: React.FC = () => {
  const { cart } = useCart();
  if (cart.length === 0) return <div>Your cart is empty.</div>;
  const handleCheckout = () => {
    alert('Checkout successful! (demo)');
  };
  return (
    <div className="checkout-page">
      <h2>Checkout</h2>
      <ul>
        {cart.map(item => (
          <li key={item.product}>
            Product ID: <b>{item.product}</b> &times; {item.qty}
          </li>
        ))}
      </ul>
      <button className="checkout-btn" onClick={handleCheckout}>Buy Now</button>
    </div>
  );
};
export default CheckoutPage;
