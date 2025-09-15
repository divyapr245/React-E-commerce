import React from 'react';
import { useCart } from "../cart_context";

const CartPage = () => {
  const { cart } = useCart();

  return (
    <div className="cart-page">
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <ul>
          {cart.map((item) => (
            <li key={item.id} className="cart-item">
              <span>Product ID: {item.id}</span> <br />
              <span>Quantity: {item.quantity}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CartPage;
