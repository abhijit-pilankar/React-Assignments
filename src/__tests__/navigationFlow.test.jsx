import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import { App, ConfigProvider } from 'antd';
import authReducer from '../store/authSlice';
import usersReducer from '../store/usersSlice';
import { authPersistenceMiddleware } from '../store/authPersistenceMiddleware';
import DashboardPage from '../pages/DashboardPage';
import UserDetailPage from '../pages/UserDetailPage';

jest.mock('../services/api', () => ({
  login: jest.fn(),
  fetchUsers: jest.fn(),
  fetchUserById: jest.fn(),
}));

import { fetchUsers, fetchUserById } from '../services/api';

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

const authState = { token: 't', isAuthenticated: true, loading: false, error: null };

function createStore(usersState) {
  return configureStore({
    reducer: { auth: authReducer, users: usersReducer },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(authPersistenceMiddleware),
    preloadedState: {
      auth: authState,
      users: usersState,
    },
  });
}

function renderAppRoutes(store, initialEntry) {
  return render(
    <Provider store={store}>
      <ConfigProvider>
        <App>
          <MemoryRouter initialEntries={[initialEntry]}>
            <Routes>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/users/:id" element={<UserDetailPage />} />
            </Routes>
          </MemoryRouter>
        </App>
      </ConfigProvider>
    </Provider>,
  );
}

describe('Dashboard → profile navigation (regression: clearUsers on unmount)', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    fetchUsers.mockResolvedValue([sampleUser]);
    fetchUserById.mockResolvedValue(sampleUser);
  });

  it('keeps user in Redux after dashboard unmount and shows profile', async () => {
    const store = createStore({
      list: [sampleUser],
      loading: false,
      error: null,
      detailLoading: false,
      detailError: null,
    });

    const { unmount } = renderAppRoutes(store, '/dashboard');
    unmount();

    expect(store.getState().users.list).toHaveLength(1);

    renderAppRoutes(store, '/users/1');

    await waitFor(() => {
      expect(screen.getByTestId('user-profile')).toBeInTheDocument();
      expect(screen.getByText('Leanne Graham')).toBeInTheDocument();
    });
    expect(store.getState().users.list).toHaveLength(1);
  });

  it('navigates from dashboard tile link to profile without clearing users', async () => {
    const user = userEvent.setup();
    const store = createStore({
      list: [sampleUser],
      loading: false,
      error: null,
      detailLoading: false,
      detailError: null,
    });

    renderAppRoutes(store, '/dashboard');

    const profileLink = screen.getByRole('link', { name: /view profile for leanne graham/i });
    await user.click(profileLink);

    await waitFor(() => {
      expect(screen.getByTestId('user-profile')).toBeInTheDocument();
    });
    expect(store.getState().users.list).toHaveLength(1);
    expect(fetchUserById).not.toHaveBeenCalled();
  });
});
