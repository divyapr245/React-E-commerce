import React, { useEffect, useState, useContext, useRef } from 'react';
import axios from 'axios';
import { useCable } from '../../context/CableContext';
import { useLocation, useParams } from 'react-router';
import { useDispatch } from 'react-redux';
import { setOpenChatUser, clearOpenChatUser } from '../../features/chat/chatSlice';
import { setUserStatus } from '../../features/chat_users/chatUsersSlice';
import getAuthHeaders from '../utils/getAuthHeaders';
import { useSelector } from 'react-redux';
import { updateReadMessage } from '../../features/messages/chatRoomSlice';
import '../../css/chat.css';

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const {cable}  = useCable();
   const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
  //const {currentUser} = useUser()
  const location = useLocation();
  const { room_id } = useParams();
  const recipient = location.state?.recipient;
  const sender = location.state?.sender;
  const dispatch = useDispatch()
  const recipientStatus = useSelector(
    (state) => state.chatUsers.users[currentUser == recipient ? sender : recipient]
  );
  const user_id =  currentUser == recipient ? sender : recipient
  const cableRef = useRef();
  const bottomRef = useRef(null);
  const scrollRef = useRef(null);



  function send_message(){
    axios.post(`http://localhost:3000/create_message`, {
      message: {
        body: text,
        recipient_id: currentUser == recipient ? sender : recipient
      }
    }, getAuthHeaders())
    .then((response) => {
      setText('')
    })
    .catch((error) => {
      console.log(error)
    })
  }
  useEffect(() => {
    axios.get(`http://localhost:3000/chat_rooms/presence?id=${user_id}`, getAuthHeaders())
      .then((response) => {
        dispatch(setUserStatus({ user_id: response.data.user_id, status: response.data.current_status }));
      })
      .catch((error) => {
        console.log(error);
      })
    
    dispatch(setOpenChatUser(room_id))
    axios.get(`http://localhost:3000/chat_room/${room_id}`, getAuthHeaders())
      .then((response) => {
        setMessages(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  useEffect(() => {
    axios.patch(`http://localhost:3000/update_all_messages/${room_id}`, {

    } ,getAuthHeaders())
      .then((response) => {
        dispatch(updateReadMessage(room_id));
        console.log("messages updated successfully");
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  useEffect(() => {
     
    if (currentUser && recipient && sender && cable) {
      let subscription; 
      try {
        subscription = cable.subscriptions.create(
          {
            channel: 'ChatsChannel',
            sender_id: sender,
            recipient_id: recipient,
          },
          {
            received: (message) => {
              console.log('🚀 Message received:', message);
              setMessages((prev) => [...prev, message]);
              if (message.account_id !== currentUser) {
                axios.put(`http://localhost:3000/update_message/${message.id}`, {}, getAuthHeaders())
                  .then(() => {
                    console.log(`Marked message ${message.id} as read`);
                  })
                  .catch((error) => {
                    console.error(`Failed to mark message as read:`, error);
                  });
              }
            },
          }
        );
  
        return () => {
          dispatch(clearOpenChatUser())
          if (subscription) {
            cable.subscriptions.remove(subscription);
            console.log('🧹 Subscription cleaned up');
          }
        };
      } catch (err) {
        console.error("Error during subscription setup:", err);
      }
    } else {
      console.warn("Missing required params: sender, recipient, or cable.");
    }
  }, [currentUser, recipient, sender, cable]);
  
  useEffect(() => {
    if (cable && currentUser) {
      const presenceSub = cable.subscriptions.create(
        {
          channel: 'PresenceChannel',
          room_id: room_id,
          user_id: user_id
        },
        {
          received: (data) => {
            if (data.user_id !== currentUser) {
              //alert(`user with id ${data.user_id} is ${data.status}`);
              dispatch(setUserStatus({ user_id: data.user_id, status: data.status }));
            }
          },
        }
      );
      cableRef.current = presenceSub;
      const sendHeartbeat = () => {
        presenceSub.send({ type: 'heartbeat', room_id: room_id, user_id: user_id });
      };
  
      const interval = setInterval(() => {
        sendHeartbeat();
      }, 15000); 

      return () => {
        clearInterval(interval);
        cable.subscriptions.remove(presenceSub);
        
      };
    }
  }, [cable, currentUser]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);
  

  return (
    <div className="chat-container">
      <div className="messages-wrapper">
        <div className="status-bar">
          <h2 className="chat-header">
            Chat with {currentUser == recipient ? sender : recipient}
          </h2>
          <span className={`status-badge ${recipientStatus === "online" ? "green" : "gray"}`}>
            {recipientStatus}
          </span>
          <hr className="divider" />
        </div>

        <div className="messages-scroll" ref={scrollRef}>
          {messages.map((msg, idx) => {
            const isSentByCurrentUser = msg.account_id === currentUser;
            return (
              <div
                key={idx}
                className={`message-row ${isSentByCurrentUser ? 'sent' : 'received'}`}
              >
                <div className={`message-bubble ${isSentByCurrentUser ? 'sent' : 'received'}`}>
                  {msg.body}
                </div>
              </div>
            );
          })}
        </div>
        <div ref={bottomRef} />
      </div>

      <div className="input-wrapper">
        <input
          type="text"
          onChange={(e) => setText(e.target.value)}
          value={text}
          placeholder="Type a message..."
          className="chat-input"
        />
        <button onClick={send_message} className="chat-button">
          Send
        </button>
      </div>
    </div>
  );


}
