import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import { RiPhoneFill } from "react-icons/ri";

import Notification from "./notification";
import "../css/nav_bar.css";
import CartContext from "../context/CartContext";
import { useAuthCheck } from "../hooks/useAuthCheck";
import MessageNotifications from "./message_functionality/message_notifications";
import ChatRooms from "./message_functionality/chat_rooms";
import SearchBar from "./search_bar";

const NavBar = () => {
  const { cart } = useContext(CartContext);
  const cartItemsCount = cart?.count || 0;
  const isAuthenticated = useAuthCheck(false);

  return (
    isAuthenticated && (
      <>
        <div className="top-bar">
          <div className="left-top-bar">
            <p>Welcome to our store multicart</p>
            <p><RiPhoneFill style={{ marginRight: "5px" }} />
              Call us: 123-456-789
            </p>
          </div>
          <p>My Account</p>
        </div>
        <header className="navbar">
          <nav className="navbar-container">
            {/* Left section */}
            <div className="navbar-left">
              <Link to={"/"} className="navbar-link">
                <h2>Home</h2>
              </Link>
              <SearchBar />
            </div>

            {/* Right section */}
            <div className="navbar-right">
              <Link to={"/get_list_of_orders"} className="navbar-link">
                <h2>Orders</h2>
              </Link>
              <Notification />
              <MessageNotifications />
              <ChatRooms />
              <Link to="/cart" className="cart-icon-wrapper">
                <FaShoppingCart className="cart-icon" />
                {cartItemsCount > 0 && (
                  <span className="cart-count">{cartItemsCount}</span>
                )}
              </Link>
            </div>
          </nav>
        </header>
      </>
    )
  );
};

export default NavBar;
