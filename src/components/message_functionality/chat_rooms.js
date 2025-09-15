import React, {useEffect} from 'react';
import { useCable } from '../../context/CableContext';
import { Link } from 'react-router-dom';
import { LuMessagesSquare } from "react-icons/lu";
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { setChatRooms } from '../../features/messages/chatRoomSlice';
import "../../css/chat_rooms.css";

import getAuthHeaders from '../utils/getAuthHeaders';
export default function ChatRooms() {
  const dispatch = useDispatch();
  const totalUnread = useSelector((state) =>
    state.chatRooms.items.reduce((sum, room) => sum + room.unread_count, 0)
  );
  useEffect(() => {
    axios.get('http://localhost:3000/chat_rooms', getAuthHeaders()) 
      .then(response => { 
        dispatch(setChatRooms(response.data));
      })
      .catch(error => {
        console.error('Error fetching chat rooms:', error);
      });
  }, []);
  return (
    <div className="chat-icon-wrapper">
      <Link to="/chat-rooms" title="Chat Rooms">
        <div className="icon-container">
          <LuMessagesSquare style={{ cursor: 'pointer', fontSize: '24px' }} />
          {totalUnread > 0 && (
            <span className="chat-badge">{totalUnread}</span>
          )}
        </div>
      </Link>
    </div>
  );
}