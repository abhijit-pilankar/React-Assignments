import { createSlice } from '@reduxjs/toolkit';
import { getAccessToken, removeAccessToken, setAccessToken } from '../utils/storage';

const initialState = {
  token: getAccessToken(),
  isAuthenticated: Boolean(getAccessToken()),
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      state.token = action.payload;
      state.isAuthenticated = true;
      setAccessToken(action.payload);
    },
    logout: (state) => {
      state.token = null;
      state.isAuthenticated = false;
      removeAccessToken();
    },
  },
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;
