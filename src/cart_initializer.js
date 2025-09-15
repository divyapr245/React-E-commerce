import { useEffect } from 'react';
import { fetchCart } from './services/cart';
import { useCart } from './cart_context';

const CartInitializer = () => {
  const { dispatch } = useCart();

  useEffect(() => {
    const loadCart = async () => {
      try {
        const res = await fetchCart();
        dispatch({ type: 'SET_CART', payload: res.data });
      } catch (err) {
        console.error('Cart fetch failed', err);
      }
    };

    loadCart();
  }, [dispatch]);

  return null; // doesn't render anything
};
