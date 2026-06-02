import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import { authPersistenceMiddleware } from './authPersistenceMiddleware';
import usersReducer from './usersSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    users: usersReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(authPersistenceMiddleware),
});
