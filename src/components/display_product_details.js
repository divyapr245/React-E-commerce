import React, { useEffect, useState, useContext } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import "../css/display_product_details.css";
import AddToCartButton from "./add_to_cart_button";
import CartContext from "../context/CartContext";
import ShowProductFeedback from "./Feedback/show_product_feedback";
import { useDispatch } from "react-redux";
import { addToCart, syncCartWithServer } from "../features/cart/cartSlice";

export default function DisplayProductDetails() {
  const location = useLocation();
  const params_id = location.state?.product_id;
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1); // default quantity
  const dispatch = useDispatch()

  const handleAddToCart = () => {
    const item = {
      product: product,
      quantity: quantity,
    };

    // Add to Redux local store
    dispatch(addToCart(item));

    // Send to backend
    dispatch(syncCartWithServer({ id: item.product.id, quantity: item.quantity }));
  };

  useEffect(() => {
    if (!params_id) return;

    const url = `http://localhost:3000/products/${params_id}`;
    axios
      .get(url)
      .then((response) => {
        setProduct(response.data.product);
      })
      .catch((error) => {
        console.error("Error fetching product:", error);
      });
  }, [params_id]);

  if (!product) return <p>Loading...</p>;

  return (
    <>
      <div className="product-container">
        <div className="product-image">
          <img src={product.image_url} alt={product.name} className="product-img" />
        </div>
        <div className="product-details">
          <h2>{product.description}</h2>
          <h3>Price:</h3>
          <p className="product-price">${product.price}</p>
          <h3>About the item:</h3>
          <div className="product-details-d1">
            <ul>
              {product.product_description?.trim().split("    ").map((item, index) => (
                <li key={index}>{item}</li>
              )) || <li>No details available</li>}
            </ul>
          </div>
          
        </div>
        <div className="cart">
          <p>In Stock</p>
          
          {/* Quantity Selector */}
          <label htmlFor="quantity">Quantity:</label>
          <select
            id="quantity"
            value={quantity}
            onChange={(e) => setQuantity(parseInt(e.target.value))}
          >
            {[1, 2, 3].map((q) => (
              <option key={q} value={q}>{q}</option>
            ))}
          </select>

          {/* Add to Cart Button */}
          <button className="cart-button" onClick={handleAddToCart}>
            Add to Cart
          </button>

          {/* Optional: another AddToCartButton if needed */}
        </div>
      </div>
      <hr className="section-divider" />
      <div>
        <ShowProductFeedback product_id={params_id}/>
      </div>
    </>
  );
}
