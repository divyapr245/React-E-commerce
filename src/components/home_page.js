import { useNavigate } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import axios from "axios";
import Carousel from "react-bootstrap/Carousel";
import HomePageCarousel from "./home_page_carousel";
import { Link } from 'react-router-dom';
import { useUser } from "../context/UserContext";
import { useCable } from "../context/CableContext";
import { useDispatch } from "react-redux";
import { addNotification } from "../features/notifications/notificationSlice";
import { setUserStatus } from "../features/chat_users/chatUsersSlice";
import { updateChatRoomsMessage } from "../features/messages/chatRoomSlice";
import "../css/home_page.css";

export default function HomePage() {
  let navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const { setCurrentUser } = useUser();
  // Fetch Data from API
  const {disconnectCable} = useCable();
  const subscriptionRef = useRef(null);
  const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
  const dispatch = useDispatch();

  // useEffect(() => {
  //   if (currentUser && !subscriptionRef.current) {
  //     subscriptionRef.current = cable.subscriptions.create(
  //       { channel: "UserChannel"},
  //       {
  //         received: (data) => {
  //           if (data.type == 'ChatNotification') {
  //             console.log("received data", data.notification_data);
  //             dispatch(addNotification(data.notification_data));
  //             alert(data.title);
  //           }
  //           else if (data.type == 'UserStatus') {
  //             dispatch(setUserStatus({ user_id: data.user_id, status: data.current_status }));
  //           }
  //           else if (data.type == 'Message') {
  //             dispatch(updateChatRoomsMessage(data.message))
  //           }
            
            
  //         }
  //       }
  //     );
  //   }

  //   return () => {
  //     if (subscriptionRef.current) {
  //       console.log("Unsubscribing from UserChannel");
  //       subscriptionRef.current.unsubscribe();
  //       subscriptionRef.current = null;
  //     }
  //   };
  // }, [currentUser]);
  useEffect(() => {
    const url = "http://localhost:3000/categories";
    axios
      .get(url)
      .then((response) => {
        setCategories(response.data);
      })
      .catch((error) => {
        console.error("Error fetching categories:", error);
      });
  }, []);

  const handleLogout = () => {

    disconnectCable();
    sessionStorage.removeItem("token");
    setCurrentUser(null);
    //window.location.href = "/login";
    navigate("/login");
  };

  return (
    <>
      <div>
        {/* Header Section */}
        <div className="main">
          <h1>Welcome to Home Page</h1>
          <ul>
            <li>
              <button onClick={handleLogout}>Log Out</button>
            </li>
          </ul>
        </div>

        {/* Carousel Section */}
        <div className="primary-main">
          <div className="secondary">
            <Carousel>
              {[
                "https://m.media-amazon.com/images/I/81KkrQWEHIL._SX3000_.jpg",
                "https://m.media-amazon.com/images/I/81ljXMW0qIL._SX3000_.jpg",
                "https://m.media-amazon.com/images/I/61zAjw4bqPL._SX3000_.jpg",
                "https://m.media-amazon.com/images/I/61lwJy4B8PL._SX3000_.jpg",
              ].map((image, index) => (
                <Carousel.Item key={index}>
                  <img src={image} alt={`Slide ${index + 1}`} />
                </Carousel.Item>
              ))}
            </Carousel>
          </div>

          {/* Product Section */}
          <div className="box-container">
            {categories.map((category) => (
              <div className="box" key={category.id}>
                <h2>{category.name}</h2>
                <div className="product-grid">
                  {category.subcategories
                    .filter((subcategory) => subcategory.is_featured === false)
                    .map((subcategory) => (
                      
                      <Link to='/list_of_products' state= {{category_id: subcategory.id}}>
                        <div className="product-box" key={subcategory.id}>
                          <img
                            src={subcategory.image_url}
                            alt={subcategory.name}
                          />
                          <div className="product-heading">
                            <span>{subcategory.name}</span>
                          </div>
                        </div>
                      </Link>
                    ))}
                </div>
              </div>
            ))}
          </div>
          <HomePageCarousel  data = {categories.filter(category => category.name !== "Beauty")}/>
          <HomePageCarousel data={categories.filter(category => category.name === "Beauty")} />
        </div>
      </div>
    </>
  );
}
