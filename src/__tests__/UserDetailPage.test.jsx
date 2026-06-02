import { render, screen, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import UserDetailPage from '../pages/UserDetailPage';
import usersReducer from '../store/usersSlice';
import authReducer from '../store/authSlice';
import { authPersistenceMiddleware } from '../store/authPersistenceMiddleware';

jest.mock('../services/api', () => ({
  fetchUserById: jest.fn(),
  fetchUsers: jest.fn(),
}));

import { fetchUserById } from '../services/api';

const sampleUser = {
  id: 1,
  username: 'Bret',
  name: 'Leanne Graham',
  email: 'Sincere@april.biz',
  phone: '1-770-736-8031 x56442',
  website: 'hildegard.org',
  address: { street: 'Kulas Light', suite: 'Apt. 556', city: 'Gwenborough', zipcode: '92998-3874' },
  company: { name: 'Romaguera-Crona' },
};

function renderDetail(initialEntries, preloadedUsers = { list: [sampleUser], loading: false, error: null, detailLoading: false, detailError: null }) {
  const store = configureStore({
    reducer: { users: usersReducer, auth: authReducer },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(authPersistenceMiddleware),
    preloadedState: {
      users: preloadedUsers,
      auth: { token: 't', isAuthenticated: true, loading: false, error: null },
    },
  });

  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={initialEntries}>
        <Routes>
          <Route path="/users/:id" element={<UserDetailPage />} />
        </Routes>
      </MemoryRouter>
    </Provider>,
  );
}

describe('UserDetailPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    fetchUserById.mockResolvedValue(sampleUser);
  });

  it('renders user profile when user is in Redux (navigation from dashboard)', () => {
    renderDetail(['/users/1']);
    expect(screen.getByTestId('user-profile')).toBeInTheDocument();
    expect(screen.getByText('Leanne Graham')).toBeInTheDocument();
    expect(fetchUserById).not.toHaveBeenCalled();
  });

  it('fetches user by id when list was cleared (deep link / refresh)', async () => {
    renderDetail(['/users/1'], {
      list: [],
      loading: false,
      error: null,
      detailLoading: false,
      detailError: null,
    });

    await waitFor(() => {
      expect(fetchUserById).toHaveBeenCalledWith('1');
    });

    await waitFor(() => {
      expect(screen.getByTestId('user-profile')).toBeInTheDocument();
      expect(screen.getByText('Leanne Graham')).toBeInTheDocument();
    });
  });
});
