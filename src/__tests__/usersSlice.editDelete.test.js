import { configureStore } from '@reduxjs/toolkit';
import usersReducer, { deleteUser, updateUser } from '../store/usersSlice';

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

describe('usersSlice edit/delete business logic', () => {
  it('updateUser merges fields in store', () => {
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

    store.dispatch(updateUser({ ...sampleUser, email: 'new@email.com' }));
    expect(store.getState().users.list[0].email).toBe('new@email.com');
  });

  it('deleteUser removes user from store', () => {
    const store = configureStore({
      reducer: { users: usersReducer },
      preloadedState: {
        users: {
          list: [sampleUser, { ...sampleUser, id: 2, name: 'Other' }],
          loading: false,
          error: null,
          detailLoading: false,
          detailError: null,
        },
      },
    });

    store.dispatch(deleteUser(1));
    expect(store.getState().users.list).toHaveLength(1);
    expect(store.getState().users.list[0].id).toBe(2);
  });
});
