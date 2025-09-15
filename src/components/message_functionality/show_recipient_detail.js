import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import getAuthHeaders from "../utils/getAuthHeaders";
import { useUser } from "../../context/UserContext";
export default function ShowRecipientDetail(){
  const currentUser = useUser()
  const location = useLocation()
  const recipient = location.state?.user;
  function send_create_channel_request(){
    
    axios.post(`http://localhost:3000/chat_rooms`, {recipient_id: recipient.id}, getAuthHeaders())
    .then((response)=>{
      console.log(response.data)

    })
    .catch((error)=>{
      console.log(error)
    })
  }
  return(
    <>
      <h1>User Details</h1>
      <button onClick={send_create_channel_request}>Send Request</button>
    </>
  )
}