import usersReducer, { updateUser, deleteUser, loadUsers, loadUserById } from '../store/usersSlice';

jest.mock('../services/api', () => ({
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

describe('usersSlice', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('updates a user in the list', () => {
    const initialState = {
      list: [sampleUser],
      loading: false,
      error: null,
      detailLoading: false,
      detailError: null,
    };
    const updated = { ...sampleUser, name: 'Updated Name' };
    const state = usersReducer(initialState, updateUser(updated));
    expect(state.list[0].name).toBe('Updated Name');
  });

  it('deletes a user from the list', () => {
    const initialState = {
      list: [sampleUser, { ...sampleUser, id: 2 }],
      loading: false,
      error: null,
      detailLoading: false,
      detailError: null,
    };
    const state = usersReducer(initialState, deleteUser(1));
    expect(state.list).toHaveLength(1);
    expect(state.list[0].id).toBe(2);
  });

  it('handles loadUsers fulfilled', () => {
    const initialState = {
      list: [],
      loading: true,
      error: null,
      detailLoading: false,
      detailError: null,
    };
    const state = usersReducer(initialState, {
      type: loadUsers.fulfilled.type,
      payload: [sampleUser],
    });
    expect(state.loading).toBe(false);
    expect(state.list).toHaveLength(1);
  });

  it('handles loadUserById fulfilled and upserts user', () => {
    const initialState = {
      list: [],
      loading: false,
      error: null,
      detailLoading: true,
      detailError: null,
    };
    const state = usersReducer(initialState, {
      type: loadUserById.fulfilled.type,
      payload: sampleUser,
    });
    expect(state.detailLoading).toBe(false);
    expect(state.list[0]).toEqual(sampleUser);
  });

  it('loadUsers skips API when list already populated', async () => {
    fetchUsers.mockResolvedValue([sampleUser]);
    const { configureStore } = await import('@reduxjs/toolkit');
    const store = configureStore({
      reducer: { users: usersReducer },
      preloadedState: {
        users: {
          list: [sampleUser],
          loading: false,
          error: null,
          detailLoading: false,
          detailError: null,
        },
      },
    });

    await store.dispatch(loadUsers());
    expect(fetchUsers).not.toHaveBeenCalled();
  });

  it('loadUserById skips fetch when user already in list', async () => {
    fetchUserById.mockResolvedValue(sampleUser);
    const { configureStore } = await import('@reduxjs/toolkit');
    const store = configureStore({
      reducer: { users: usersReducer },
      preloadedState: {
        users: {
          list: [sampleUser],
          loading: false,
          error: null,
          detailLoading: false,
          detailError: null,
        },
      },
    });

    await store.dispatch(loadUserById(1));
    expect(fetchUserById).not.toHaveBeenCalled();
  });

  it('loadUserById fetches when user not in list', async () => {
    fetchUserById.mockResolvedValue(sampleUser);
    const { configureStore } = await import('@reduxjs/toolkit');
    const store = configureStore({ reducer: { users: usersReducer } });

    await store.dispatch(loadUserById(1));
    expect(fetchUserById).toHaveBeenCalledWith(1);
    expect(store.getState().users.list).toHaveLength(1);
  });
});
