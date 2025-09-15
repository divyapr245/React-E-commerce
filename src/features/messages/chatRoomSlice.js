import { createSlice } from "@reduxjs/toolkit";
const chatRoomsSlice = createSlice({
    name: "chatRooms",
    initialState: {
        items: [],
    },
    reducers: {
        setChatRooms: (state, action) => {
            state.items = action.payload;
        },
        updateChatRoomsMessage: (state, action) => {
            const { chat_room_id } = action.payload;
            const chatRoom = state.items.find(room => room.id === chat_room_id);
            if (chatRoom) {
                chatRoom.last_unread_message = action.payload;
                chatRoom.unread_count += 1
            }
        },
        updateReadMessage: (state, action) => {
            const  room_id = action.payload;
            console.log("Stte data", state.items)
            const chatRoom = state.items.find(room => room.id == room_id);
            console.log("chatRoom find", chatRoom)
            if (chatRoom) {
                chatRoom.unread_count = 0;
                chatRoom.last_unread_message = null;
            }
        }
    },
});
export const { setChatRooms, updateChatRoomsMessage, updateReadMessage } = chatRoomsSlice.actions;
export default chatRoomsSlice.reducer;