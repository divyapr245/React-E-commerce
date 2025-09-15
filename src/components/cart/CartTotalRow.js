import React from 'react';
import { useNavigate } from 'react-router';
import '../../css/cart_total_row.css'


const CartTotalRow = ({ cart }) => {
  const total = cart.reduce((acc, curr) => {
    const rawPrice = curr.product?.price || '0';
    const price = parseFloat(rawPrice.trim()) || 0;
    const quantity = curr.quantity || 0;
    return acc + price * quantity;
  }, 0);
  const navigate = useNavigate();

  const handleClick = () =>{
    navigate('/stripe', {state: {amount: total}})
  }

  return (
    <>
      <div className="cart-total-container">
        <p className="cart-total-amount">Subtotal({cart.length} Items): ${total.toFixed(2)}</p>
        <button className="checkout-button" onClick={handleClick}>Checkout</button>
      </div>
    </>
  );
};

export default CartTotalRow;
