import React, { useEffect, useState } from 'react';
import axios from 'axios';
import getAuthHeaders from '../utils/getAuthHeaders';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';



export default function ChatRoomList() {
  const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
  const chatRooms = useSelector((state) => state.chatRooms?.items);
  //const [chatRooms, setChatRooms] = useState([]);
  const dispatch = useDispatch();
  const usersPresence = useSelector((state) => state.chatUsers.users);

 

  return (
    <div>
      <h2>Your Chat Rooms</h2>
      <ul>
        {chatRooms.map(room => {
          const otherUserId =
            currentUser === room.recipient_id ? room.sender_id : room.recipient_id;
          const presence = usersPresence?.[otherUserId];
          return (
            <Link
              to={`/chat/${room.id}`}
              state={{ sender: room.sender_id, recipient: room.recipient_id }}
              key={room.id}
            >
              <li style={{ listStyle: 'none', marginBottom: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <strong>{`Chat with: ${room.recipient_id}  ${room.sender_id}`}</strong>
                  {presence === 'online' && (
                    <span
                      style={{
                        display: 'inline-block',
                        width: '10px',
                        height: '10px',
                        borderRadius: '50%',
                        backgroundColor: 'green',
                        marginLeft: '10px',
                      }}
                    />
                  )}
                </div>
  
                {room.last_unread_message && (
                  <div style={{ marginTop: '5px', fontSize: '14px', color: '#555' }}>
                     {room.last_unread_message.body}
                  </div>
                )}
  
              </li>
            </Link>
          );
        })}
      </ul>
    </div>
  );
  
}
