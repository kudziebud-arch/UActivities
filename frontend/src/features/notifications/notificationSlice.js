import { createSlice } from '@reduxjs/toolkit';

const notificationSlice = createSlice({
  name: 'notifications',
  initialState: { list: [] },
  reducers: {
    setNotification(state, action) {
      state.list.unshift({ id: Date.now(), ...action.payload });
      if (state.list.length > 5) state.list.pop();
    },
    clearNotifications(state) {
      state.list = [];
    },
  },
});

export const { setNotification, clearNotifications } = notificationSlice.actions;
export default notificationSlice.reducer;
