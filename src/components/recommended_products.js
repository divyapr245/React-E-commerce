import React, { useEffect, useState } from "react";   
import axios from "axios";  
import getAuthHeaders from "./utils/getAuthHeaders";  
import '../css/recommended_product.css'
import { useDispatch } from "react-redux";
import { addToCart, syncCartWithServer } from "../features/cart/cartSlice";

export default function RecommendedProducts(){
  const [rec_product, set_rec_product] = useState([])
  const url = `http://localhost:3000/recommended_products`;
  const dispatch = useDispatch();
  useEffect(()=>{
    axios
      .get(url, getAuthHeaders())
      .then(response => {
        set_rec_product(response.data.product)
      })
  }, [])
  function handleCart(product) {
    console.log("Add to cart successfully")
    const itemToAdd = {
      id: product.id,          // ID of the product
      quantity: 1,             // Default quantity
      product: {               // Nesting inside "product" to match existing cart format
        id: product.id,
        image_url: product.image_url,
        description: product.description,
        price: product.price
      }
    };
  
    dispatch(addToCart(itemToAdd));
    dispatch(syncCartWithServer({ id: product.id, quantity: 1 }));
  }
  return (
    <div className="recommended-products-container">
      <h7>Pair with your cart</h7>
      {rec_product.map((p) => (
        <div className="recommended-product-card" key={p.id}>
          <img src={p.image_url} alt={p.description} className="recommended-product-image" />
          
          <div className="recommended-product-info">
            <p className="recommended-product-description">
              {p.description?.split(" ").slice(0, 5).join(" ")}...
            </p>
            <p className="recommended-product-price">₹{p.price}</p>
            <button className="recommended-add-to-cart-btn" onClick={()=>handleCart(p)}>Add to Cart</button>
          </div>
        </div>
      ))}
    </div>
  );
  
}