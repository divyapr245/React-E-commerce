import React, {useState, useEffect} from "react";
import { useAuthCheck } from "../hooks/useAuthCheck";
import axios from "axios";
import CartContext from "../context/CartContext";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import HomePage from "./home_page";
import DisplayProducts from './display_products';
import DisplayProductDetails from './display_product_details';
import LogInPage from "./log_in_page";
import SignUpPage from "./sign_up_page";
import NavBar from "./nav_bar";
import Cart from "./cart/cart";
import {store} from '../app/store'
import { Provider } from "react-redux";
import StripeContainer from "./stripe_container"; 
import OrderDetail from "./order_detail";
import Orders from "./orders";
import FeedbackForm from "./Feedback/feedback_form";
import ThankYouPage from "./Feedback/feedback_thanks";
import ShowRecipientDetail from "./message_functionality/show_recipient_detail";
import Chat from "./message_functionality/chat";
import ChatRoomList from "./message_functionality/chat_room_list";
export default function AppRoutes() {
    const [cart, setCart] = useState([]);
     
    const url = `http://localhost:3000/cart`;
    
    function PrivateRoute({ element }) {
        let navigate = useNavigate();
        const isAuthenticated = useAuthCheck(true);
        return isAuthenticated ? element : navigate("/login");
    }
  
    return (
      
      <Provider store={store}>
        <NavBar />
        <Routes>
          <Route path="/login" element={<LogInPage />} />
          <Route path="/sign_up" element={<SignUpPage />} />
          <Route path="/" element={<PrivateRoute element={<HomePage />} />} />
          <Route path="/list_of_products" element={<PrivateRoute element={<DisplayProducts />} />} />
          <Route path="/product_details" element={<PrivateRoute element={<DisplayProductDetails />} />} />
          <Route path="/cart" element={<PrivateRoute element={<Cart />} />} />
          <Route path="/stripe" element={<PrivateRoute element={<StripeContainer />} />}/>
          <Route path="/order_detail" element={<PrivateRoute element={<OrderDetail />} />}/>
          <Route path="/get_list_of_orders" element={<PrivateRoute element={<Orders />} />}/>
          <Route path="/feedback_form/:token" element={<FeedbackForm />} />
          <Route path="/successful_feedback" element={<ThankYouPage />} />
          <Route path="/user_detail" element={<PrivateRoute element = {<ShowRecipientDetail />} />} />
          <Route path="/chat/:room_id" element={<PrivateRoute element = {<Chat />} />} />
          <Route path="/chat-rooms" element={<PrivateRoute element = {<ChatRoomList />} />} />
        </Routes>
      </Provider>
    );
  }
  