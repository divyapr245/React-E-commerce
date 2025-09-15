// src/context/UserContext.js
import React, { createContext, useState, useEffect, useContext } from "react";
import getAuthHeaders from "../components/utils/getAuthHeaders";
import axios from "axios";

const UserContext = createContext(null);

export const UserProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);

  const fetchUser = async () => {
    try {
      const response = await axios.get("http://localhost:3000/current_user_details", getAuthHeaders());
      setCurrentUser(response.data);
      sessionStorage.setItem("currentUser", JSON.stringify(response.data.current_user.id));
    } catch (error) {
      console.log("Failed to fetch user:", error);
      setCurrentUser(null);
    }
  };
   
  useEffect(() => {
    fetchUser(); // initial load
  }, []);

  // useEffect(() => {
  //  axios.get("http://localhost:3000/current_user_details", getAuthHeaders())
  //  .then((response)=>{
  //   setCurrentUser(response.data)
  //  })
  //  .catch((error)=>{
  //   console.log(error)
  //  })
  // }, []);

  return (
    <UserContext.Provider value={{ currentUser, setCurrentUser, refreshUser: fetchUser }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
