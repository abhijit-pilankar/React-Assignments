import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { login } from '../services/api';
import { getLoginErrorMessage } from '../utils/loginErrors';
import { getAccessToken } from '../utils/storage';

export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async ({ username, password }, { rejectWithValue }) => {
    try {
      const data = await login(username, password);
      const token = data.access_token || data.token || data.accessToken;
      if (!token) {
        return rejectWithValue('Invalid Login');
      }
      return token;
    } catch (err) {
      return rejectWithValue(getLoginErrorMessage(err));
    }
  },
);

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    token: getAccessToken(),
    isAuthenticated: Boolean(getAccessToken()),
    loading: false,
    error: null,
  },
  reducers: {
    logout: (state) => {
      state.token = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.error = null;
    },
    clearAuthError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { logout, clearAuthError } = authSlice.actions;
export default authSlice.reducer;
