import { loginUser, logout } from './authSlice';
import { removeAccessToken, setAccessToken } from '../utils/storage';

/** Side effects for auth tokens live in middleware, not reducers. */
export const authPersistenceMiddleware = () => (next) => (action) => {
  const result = next(action);

  if (loginUser.fulfilled.match(action)) {
    setAccessToken(action.payload);
  }

  if (logout.match(action)) {
    removeAccessToken();
  }

  return result;
};
