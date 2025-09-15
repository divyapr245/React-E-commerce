import React from 'react';
import CartProductRow from './CartProductRow';
import CartTotalRow from './CartTotalRow';
import RecommendedProducts from '../recommended_products';
import '../../css/cart_product_list.css'
const CartProductList = ({ cart }) => {
  return (
    <>
      <div className= 'cart-product-list-container'>
        <div className='cart-product-list-items'>
          {
            cart.map(line_item => {
              return <CartProductRow key={line_item.id} lineItem={line_item} />
            })
          }
        </div>
        <div className='inside-cart'>
          <CartTotalRow cart = {cart}/>
          <div className='recommended-products'>
            <RecommendedProducts/>
          </div>
        </div>
        
      </div>

     </>
  );
}

export default CartProductList;