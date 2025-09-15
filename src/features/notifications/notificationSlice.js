import { createSlice } from "@reduxjs/toolkit";

const notificationSlice = createSlice({
  name: "notifications",
  initialState: {
    items: [],
  },
  reducers: {
    setNotifications: (state, action) => {
      state.items = action?.payload;
    },
    addNotification(state, action) {
        state.items.unshift(action?.payload); 
    },
    markAsAccepted(state, action) {
        const chatRoomId = action.payload;
        state.items = state.items.map(item => {
          if (item.chat_room.id === chatRoomId) {
            return {
              ...item,
              chat_room: { ...item.chat_room, accepted: true },
            };
          }
          return item;
        });
    }
  },
});
export const {
    setNotifications,
    addNotification,
    markAsAccepted
  } = notificationSlice.actions;
  
  export default notificationSlice.reducer;
  