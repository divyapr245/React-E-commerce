import React from "react";
import {useLocation} from 'react-router-dom';
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import '../css/display_product.css'
export default function DisplayProducts(){
  const location = useLocation()
  const params_id = location.state.category_id
  const [product, setProduct] = useState([])
  useEffect(()=> {
    const url = `http://localhost:3000/categories/${params_id}/products`;
    axios
      .get(url)
      .then((response) => {
        setProduct(response.data.products);
      })
      .catch((error) => {
        console.error("Error fetching categories:", error);
      });
  }, [])
  return (
    <div>
      <h1>List Of Products</h1>
      <div className="product-grid">
        {product.map((element) => (
          <Link to='/product_details' state= {{product_id: element.id}}>
            <div className="product-display-box" key={element.id}>
              <div className="product-img-layout">
                <img src={element.image_url} alt={element.name} />
              </div>
              <div className="product-description">
                {element.description}
                <div className="product-price">
                ${element.price}
              </div>
              </div>
            
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
  
}