import React, { useContext, useEffect } from 'react';
import CartProductList from './CartProductList';
import CartCheckoutRow from './CartCheckoutRow';
import CartTotalRow from './CartTotalRow';
import CartContext from '../../context/CartContext';
import "../../css/cart.css"
import { useDispatch, useSelector } from 'react-redux';
import { getAllItems, getAllItemsError, getAllItemsStatus, getCartItems } from '../../features/cart/cartSlice';

const Cart = () => {
  //const { cart } = useContext(CartContext);
  const dispatch = useDispatch();
  const cart = useSelector(getAllItems)
  const cartStatus = useSelector(getAllItemsStatus)
  const cartError = useSelector(getAllItemsError)
  useEffect(()=>{
    if(cartStatus === 'idle') {
      dispatch(getCartItems())
    }
  }, [cartStatus, dispatch])


  if (cart &&  cart.length > 0) {
    return (
      <div className="container-cart">
        <CartProductList cart={cart} />
      </div>
    );
  }

  return (
    <div className="container-cart">
      <p>Your cart is currently empty.</p>
    </div>
  )
}

export default Cart;
