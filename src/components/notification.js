import React, { useEffect, useState } from "react";
import { AiOutlineBell } from "react-icons/ai";
import axios from "axios";
import getAuthHeaders from "./utils/getAuthHeaders"
import '../css/notification.css'

export default function Notification() {
  const [showDropdown, setShowDropdown] = useState(false);
  const [notification, setNotification] = useState({})
  const url = `http://localhost:3000/get_unread_notifications`;
  const markAsReadUrl = `http://localhost:3000/update_notification`
  useEffect(()=>{
    axios.get(url, getAuthHeaders())
    .then((response) => {
      setNotification(response.data)
    })
  }, [])

  useEffect(() => {
    if (!showDropdown && notification?.unread_notification?.length > 0) {
      const ids = notification.unread_notification.map((item) => (item.id));
      axios
        .put(`${markAsReadUrl}?ids=${ids}`, {}, getAuthHeaders())
        .then((res) => {
          console.log("Marked notifications as read", res.data);
          // Optionally, clear the unread notifications from UI
          setNotification((prev) => ({
            ...prev,
            unread_notification: [],
          }));
        })
        .catch((err) => {
          console.error("Error marking notifications as read", err);
        });
    }
  }, [showDropdown]); 

  return (
    <div className="notification-wrapper">
      <div className="bell-icon" onClick={() => setShowDropdown(!showDropdown)}>
        <AiOutlineBell size={24} />
      </div>

      {showDropdown && (
        <div className="notification-dropdown">
          <h3>Notifications</h3>
          {
            notification.unread_notification.map((item)=> (
              <div>
                {item.title}
              </div>
            ))
          }
        </div>
      )}
    </div>
  );
}