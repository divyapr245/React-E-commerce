import { configureStore } from '@reduxjs/toolkit'
import { applyMiddleware } from '@reduxjs/toolkit'
import { thunk } from 'redux-thunk'
import { cartReducer } from '../features/cart/cartSlice'
import chatReducer from '../features/chat/chatSlice'
import chatUsersReducer from '../features/chat_users/chatUsersSlice'
import notificationReducer from '../features/notifications/notificationSlice' 
import chatRoomsReducer from '../features/messages/chatRoomSlice'
export const store = configureStore({
  reducer: {
    cart: cartReducer,
    chat: chatReducer,
    chatUsers: chatUsersReducer,
    notifications: notificationReducer,
    chatRooms: chatRoomsReducer
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(thunk),
});