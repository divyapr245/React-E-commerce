import React from 'react';
import { useCart } from "../cart_context";
import { syncCart } from '../services/cart';

const AddToCartButton = ({ product }) => {
  const { cart, dispatch } = useCart();

  const handleAdd = async () => {
    const item = { id: product.id, quantity: 1 };

    dispatch({ type: 'ADD_ITEM', payload: item });

    try {
      await syncCart([item]);
    } catch (err) {
      console.error('Failed to sync cart:', err);
    }
  };

  return <button onClick={handleAdd}>Add to Cart</button>;
};

export default AddToCartButton;