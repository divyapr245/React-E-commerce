import React, { useState, useEffect, useRef } from "react";
import { FaMessage } from "react-icons/fa6";
import axios from "axios";
import getAuthHeaders from "../utils/getAuthHeaders";
import { useNavigate, useLocation } from "react-router";
import "../../css/message_notification.css"
import { useDispatch, useSelector } from "react-redux";
import { setNotifications, markAsAccepted } from "../../features/notifications/notificationSlice";

export default function MessageNotifications() {
  const [showDropdown, setShowDropdown] = useState(false);
  //const [notification, setNotification] = useState({});
  const notification = useSelector((state) => state.notifications.items);
  const dispatch = useDispatch();
  const location = useLocation();
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  const url = `http://localhost:3000/chat_request_notifications`;

  useEffect(() => {
    axios.get(url, getAuthHeaders()).then((response) => {
      dispatch(setNotifications(response.data));
    });
  }, []);

  useEffect(() => {
    // Close the dropdown when route changes
    setShowDropdown(false);
  }, [location]);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    if (showDropdown) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showDropdown]);

  function accept_request(chatRoomId) {
    axios
      .put(`http://localhost:3000/chat_rooms/${chatRoomId}/accept_request`, {}, getAuthHeaders())
      .then((response) => {
        alert("Thank you for accepting the request");
        dispatch(markAsAccepted(chatRoomId));
       
      })
      .catch((error) => {
        console.error("Failed to accept request", error);
      });
  }

  return (
    <>
      <div className="message-notification-wrapper">
        <div className="message-icon" onClick={() => setShowDropdown(!showDropdown)}>
          <FaMessage size={24} />
          <p>{notification?.length || 0}</p>
        </div>
      </div>

      {showDropdown && (
        <>
          <div className="overlay" />

          <div className="message-notification-dropdown" ref={dropdownRef}>
            <h3>Message Notifications</h3>
            {(notification || []).map((item, index) => (
              <div key={index} className="message-notification-item ">
                <strong>{item.title}</strong>
                <p>{item.message}</p> 
                {item.chat_room.accepted ? (
                  <button onClick={()=> navigate(`/chat/${item.chat_room.id}`, {state: {sender: item.chat_room.sender_id, recipient: item.chat_room.recipient_id}})}>Send Message</button>
                ) : (
                  <>
                    <button onClick={() => accept_request(item.chat_room.id)}>Accept</button>
                    <button>Reject</button>
                  </>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </>
  );
}
