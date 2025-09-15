import React, { useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

export default function FeedbackForm() {
  const { token } = useParams();
  const [rating, setRating] = useState(0); 
  const [comment, setComment] = useState("")
  const navigate = useNavigate()
  const handleRatingClick = (value) => {
    setRating(value);
  };

  const submitFeedback = async () =>{
    axios.post("http://localhost:3000/reviews", 
      {reviews: {token: token, rating: rating, comment: comment}}
    ).then((response) => {
      if (response.status === 201) {
        navigate("/successful_feedback",  { replace: true })
      } else {
        alert("Something went wrong.");
      }
    })
    .catch((error) => {
      console.error("Feedback submission failed:", error);
      alert("Error submitting feedback.");
      setRating(0);
      setComment("");
    });
  }

  return (
    <div className="feedback-main">
      <h1>Send Us your feedback!</h1>
      <div>
        <p>Based on your recent online purchase, how likely are you to rate us?</p>
        <div style={{ display: "flex", gap: "10px" }}>
          {[1, 2, 3, 4, 5].map((value) => (
            <div
              key={value}
              onClick={() => handleRatingClick(value)}
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "4px",
                backgroundColor: rating >= value ? "#4caf50" : "#e0e0e0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                fontWeight: "bold"
              }}
            >
              {value}
            </div>
          ))}
        </div>
        <p>Your rating: {rating > 0 ? rating : "None"}</p>
      </div>
      <div>
        <p>Would you like to add a comment?</p>
        <textarea value={comment} onChange={(e)=> setComment(e.target.value)} rows="4" cols="50"/>
      </div>
      <button onClick={submitFeedback}>Submit</button>
    </div>
  );
}
