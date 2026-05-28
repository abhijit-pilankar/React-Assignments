import authReducer, { loginSuccess, logout } from '../store/authSlice';
import * as storage from '../utils/storage';

jest.mock('../utils/storage');

describe('authSlice', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    storage.getAccessToken.mockReturnValue(null);
  });

  it('sets authenticated state on loginSuccess', () => {
    const state = authReducer(undefined, loginSuccess('test-token'));
    expect(state.isAuthenticated).toBe(true);
    expect(state.token).toBe('test-token');
    expect(storage.setAccessToken).toHaveBeenCalledWith('test-token');
  });

  it('clears auth state on logout', () => {
    const initialState = { token: 'test-token', isAuthenticated: true };
    const state = authReducer(initialState, logout());
    expect(state.isAuthenticated).toBe(false);
    expect(state.token).toBeNull();
    expect(storage.removeAccessToken).toHaveBeenCalled();
  });
});
