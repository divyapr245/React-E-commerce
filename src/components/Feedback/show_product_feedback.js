import React, { useState, useEffect } from "react";
import axios from "axios";
import getAuthHeaders from "../utils/getAuthHeaders";
import { AiOutlineUser } from "react-icons/ai";
import { FaStar } from "react-icons/fa";
import "../../css/show_product_feedback.css"
import { Link } from "react-router-dom";
import { useUser } from "../../context/UserContext";

export default function ShowProductFeedback({ product_id }) {
  const [reviews, setReviews] = useState([]);
  const { currentUser } = useUser();
  useEffect(() => {
    axios
      .get(`http://localhost:3000/reviews/${product_id}`, getAuthHeaders())
      .then((response) => {
        setReviews(response.data);
      })
      .catch((error) => {
        console.error("Error fetching reviews:", error);
      });
  }, [product_id]);
  return (
    <div className="reviews-container">
      <h2 className="reviews-heading">Top Reviews From the customer</h2>
      {reviews?.map((item, index) => (
        <div className="review-card" key={index}>
          <div className="user-info">
            <div className="user-icon">
              <AiOutlineUser size={20} color="#fff" />
            </div>
            <div className="user-details">
            { currentUser.current_user.id == item.account_details.id ? <div className="user-email">{item.account_details.email}</div> : <Link to='/user_detail' state={{user: item.account_details}}> <div className="user-email">{item.account_details.email}</div> </Link> } 
              <div> 
                {[...Array(item.rating)].map((_, index) => (
                  <FaStar key={index} color={index < item.rating ? "#FFD700" : "#ccc"}/>
                ))}
              </div>
              <div className="review-date">
                Reviewed on {item.created_at.split('T')[0]}
              </div>
              <div className="review-message">{item.title}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
