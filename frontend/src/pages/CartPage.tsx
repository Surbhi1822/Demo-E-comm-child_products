import React from 'react';
import { useCart } from '../contexts/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/cart.css';

const CartPage: React.FC = () => {
  const { cart, updateQty, removeFromCart } = useCart();
  const navigate = useNavigate();
  const total = cart.reduce((sum, item) => sum + (item.qty * 1), 0); // Dummy price for now
  return (
    <div className="cart-page">
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <div>Your cart is empty.</div>
      ) : (
        <table className="cart-table">
          <thead>
            <tr><th>Qty</th><th>Actions</th></tr>
          </thead>
          <tbody>
          {cart.map(item => (
            <tr key={item.product}>
              <td>
                <input
                  type="number"
                  min={1}
                  value={item.qty}
                  onChange={e => updateQty(item.product, +e.target.value)}
                  style={{width:'60px'}}
                />
              </td>
              <td>
                <button onClick={() => removeFromCart(item.product)} className="cart-remove">Remove</button>
              </td>
            </tr>
          ))}
          </tbody>
        </table>
      )}
      <div className="cart-summary">
        <span>Total Items: {total}</span>
        {cart.length > 0 && (
          <button className="checkout-btn" onClick={() => navigate('/checkout')}>Proceed to Checkout</button>
        )}
      </div>
    </div>
  );
};
export default CartPage;
