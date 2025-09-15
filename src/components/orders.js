import React, { useState, useEffect } from "react";
import axios from "axios";
import getAuthHeaders from "./utils/getAuthHeaders";
import "../css/orders.css"

export default function Orders() {
  const url = "http://localhost:3000/orders";
  const [data, setData] = useState([]);
  const [openOrderId, setOpenOrderId] = useState(null);

  useEffect(() => {
    axios.get(url, getAuthHeaders())
      .then((response) => {
        setData(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  const toggleOrder = (id) => {
    setOpenOrderId(prev => (prev === id ? null : id));
  };

  return (
    <div className="orders-container">
      <h1>List Of Orders</h1>
      {data.map((order) => (
        <div key={order.id} className="order-card">
          <div className="order-header" onClick={() => toggleOrder(order.id)}>
            <h3>Order #{order.id}</h3>
            <span>{openOrderId === order.id ? "▲" : "▼"}</span>
          </div>

          {openOrderId === order.id && (
            <div className="order-details">
              <h4>Total Amount: ${order.total_price}</h4>
              <div className="order-items">
                {order.order_items.map((item, idx) => (
                  <div key={idx} className="order-item">
                    <img src={item.product.image_url} alt={item.product.description} />
                    <p>{item.product.description?.split(" ").slice(0, 5).join(" ")}...</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
