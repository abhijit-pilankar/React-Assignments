import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchUserById, fetchUsers } from '../services/api';

export const loadUsers = createAsyncThunk(
  'users/loadUsers',
  async (_, { rejectWithValue }) => {
    try {
      return await fetchUsers();
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to load users');
    }
  },
  {
    condition: (_, { getState }) => {
      const { list, loading } = getState().users;
      return list.length === 0 && !loading;
    },
  },
);

export const loadUserById = createAsyncThunk(
  'users/loadUserById',
  async (userId, { rejectWithValue }) => {
    try {
      return await fetchUserById(userId);
    } catch (error) {
      return rejectWithValue(error.message || 'User not found');
    }
  },
  {
    condition: (userId, { getState }) => {
      const exists = getState().users.list.some((user) => String(user.id) === String(userId));
      return !exists;
    },
  },
);

function upsertUser(state, user) {
  const index = state.list.findIndex((item) => String(item.id) === String(user.id));
  if (index === -1) {
    state.list.push(user);
  } else {
    state.list[index] = user;
  }
}

const usersSlice = createSlice({
  name: 'users',
  initialState: {
    list: [],
    loading: false,
    error: null,
    detailLoading: false,
    detailError: null,
  },
  reducers: {
    updateUser: (state, action) => {
      upsertUser(state, action.payload);
    },
    deleteUser: (state, action) => {
      state.list = state.list.filter((user) => user.id !== action.payload);
    },
    clearUsers: (state) => {
      state.list = [];
      state.error = null;
      state.detailLoading = false;
      state.detailError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadUsers.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.length > 0) {
          state.list = action.payload;
        }
      })
      .addCase(loadUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(loadUserById.pending, (state) => {
        state.detailLoading = true;
        state.detailError = null;
      })
      .addCase(loadUserById.fulfilled, (state, action) => {
        state.detailLoading = false;
        upsertUser(state, action.payload);
      })
      .addCase(loadUserById.rejected, (state, action) => {
        state.detailLoading = false;
        state.detailError = action.payload;
      });
  },
});

export const { updateUser, deleteUser, clearUsers } = usersSlice.actions;
export default usersSlice.reducer;
