import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  openWithUserId: null, 
}

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    setOpenChatUser: (state, action) => {
      state.openWithUserId = action.payload
    },
    clearOpenChatUser: (state) => {
      state.openWithUserId = null
    },
  },
})

export const { setOpenChatUser, clearOpenChatUser } = chatSlice.actions
export default chatSlice.reducer
