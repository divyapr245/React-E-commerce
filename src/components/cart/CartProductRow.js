import React from 'react';
import "../../css/cart_product_row.css"
import { useDispatch } from 'react-redux';
import { removeItem, removeCartItems } from '../../features/cart/cartSlice';

const CartProductRow = ({ lineItem }) => {
  // console.log(lineItem)
  // const { product} = lineItem;
  const dispatch = useDispatch()
  const handleRemove = () => {
    dispatch(removeItem(lineItem.product.id));
    dispatch(removeCartItems({id: lineItem.product.id}))
  };

  return (
    <div className="cart-product-row">
      <img src={lineItem?.product?.image_url} alt={lineItem.description} className="cart-product-image" />

      <div className="cart-product-info">
        <div className="cart-product-main">
          <h4 className="cart-product-title">{lineItem?.product?.description}</h4>
          <p className="cart-product-quantity">Quantity: {lineItem?.quantity}</p>
          <p className="cart-product-quantity" onClick={handleRemove}
            style={{ color: 'red', cursor: 'pointer' }}>Delete</p>
        </div>

        <div className="cart-product-price">
          <strong>${lineItem?.product?.price}</strong>
        </div>
      </div>
    </div>
  );
};

export default CartProductRow;
