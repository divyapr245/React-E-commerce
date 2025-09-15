import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  users: {}
};

const chatUserSlice = createSlice({
  name: 'chatUsers',
  initialState,
  reducers: {
    setUserStatus: (state, action) => {
      const { user_id, status } = action.payload;
      state.users[user_id] = status;
    }
  },
});

export const {
  setUserStatus,
} = chatUserSlice.actions;

export default  chatUserSlice.reducer;
