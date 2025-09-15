import React, { createContext, useContext, useEffect, useRef } from 'react';
import actionCable from 'actioncable';
import { useDispatch } from "react-redux";
import { addNotification } from "../features/notifications/notificationSlice";
import { setUserStatus } from "../features/chat_users/chatUsersSlice";
import { updateChatRoomsMessage } from "../features/messages/chatRoomSlice";
import { useUser } from './UserContext';

// Create the context
const CableContext = createContext(null);

export const CableProvider = ({ children }) => {
  const dispatch = useDispatch();
  const subscriptionRef = useRef(null);
  const cableRef = useRef(null);
  const currentUser = useUser()

  const token = sessionStorage.getItem('token');
  //const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));

  // Initialize cable immediately (not inside useEffect)
  useEffect(() => {
    if (!cableRef.current && token && currentUser) {
      cableRef.current = actionCable.createConsumer(
        `ws://localhost:3000/cable?token=${encodeURIComponent(token)}`
      );
    }
  }, [token, currentUser]);

  // Use effect only for setting up subscription (runs once)
  useEffect(() => {
    
    if (!token || !currentUser || !cableRef.current || !cableRef.current.subscriptions) return;
     

    subscriptionRef.current = cableRef.current.subscriptions.create(
      { channel: "UserChannel" },
      {
        received: (data) => {
          if (data.type === 'ChatNotification') {
            dispatch(addNotification(data.notification_data));
            alert(data.title);
          } else if (data.type === 'UserStatus') {
            dispatch(setUserStatus({ user_id: data.user_id, status: data.current_status }));
          } else if (data.type === 'Message') {
            dispatch(updateChatRoomsMessage(data.message));
          }
        }
      }
    );

    const handleUnload = () => {
      if (cableRef.current) {
        cableRef.current.disconnect();
        cableRef.current = null;
      }
    };

    window.addEventListener('beforeunload', handleUnload);
    return () => {
      window.removeEventListener('beforeunload', handleUnload);
      handleUnload();
    };
  }, [token, currentUser]);

  const disconnectCable = () => {
    if (cableRef.current) {
      cableRef.current.disconnect();
      cableRef.current = null;
    }
  };

  return (
    <CableContext.Provider value={{ cable: cableRef.current, disconnectCable }}>
      {children}
    </CableContext.Provider>
  );
};

export const useCable = () => useContext(CableContext);
