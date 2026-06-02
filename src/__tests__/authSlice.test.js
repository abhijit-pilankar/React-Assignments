import { configureStore } from '@reduxjs/toolkit';
import authReducer, { loginUser, logout } from '../store/authSlice';
import { authPersistenceMiddleware } from '../store/authPersistenceMiddleware';
import * as storage from '../utils/storage';

jest.mock('../utils/storage');
jest.mock('../services/api', () => ({
  login: jest.fn(),
}));

import { login } from '../services/api';

describe('authSlice (pure reducers)', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    storage.getAccessToken.mockReturnValue(null);
  });

  it('sets loading on loginUser.pending', () => {
    const state = authReducer(undefined, { type: loginUser.pending.type });
    expect(state.loading).toBe(true);
    expect(storage.setAccessToken).not.toHaveBeenCalled();
  });

  it('sets token on loginUser.fulfilled without localStorage side effects', () => {
    const state = authReducer(undefined, loginUser.fulfilled('test-token'));
    expect(state.isAuthenticated).toBe(true);
    expect(state.token).toBe('test-token');
    expect(storage.setAccessToken).not.toHaveBeenCalled();
  });

  it('sets error on loginUser.rejected', () => {
    const state = authReducer(undefined, {
      type: loginUser.rejected.type,
      payload: 'Invalid Login',
    });
    expect(state.error).toBe('Invalid Login');
    expect(state.isAuthenticated).toBe(false);
  });

  it('clears auth state on logout without localStorage in reducer', () => {
    const initialState = {
      token: 'test-token',
      isAuthenticated: true,
      loading: false,
      error: null,
    };
    const state = authReducer(initialState, logout());
    expect(state.isAuthenticated).toBe(false);
    expect(state.token).toBeNull();
    expect(storage.removeAccessToken).not.toHaveBeenCalled();
  });
});

describe('authPersistenceMiddleware', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  function createTestStore() {
    return configureStore({
      reducer: { auth: authReducer },
      middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(authPersistenceMiddleware),
    });
  }

  it('persists token when login succeeds', () => {
    const store = createTestStore();
    store.dispatch(loginUser.fulfilled('persisted-token'));
    expect(storage.setAccessToken).toHaveBeenCalledWith('persisted-token');
  });

  it('removes token on logout', () => {
    const store = createTestStore();
    store.dispatch(logout());
    expect(storage.removeAccessToken).toHaveBeenCalled();
  });
});

describe('loginUser thunk', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('dispatches fulfilled with token from API', async () => {
    login.mockResolvedValue({ access_token: 'api-token' });
    const store = configureStore({
      reducer: { auth: authReducer },
      middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(authPersistenceMiddleware),
    });

    await store.dispatch(loginUser({ username: 'user', password: 'password' }));

    expect(store.getState().auth.isAuthenticated).toBe(true);
    expect(storage.setAccessToken).toHaveBeenCalledWith('api-token');
  });
});
