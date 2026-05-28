import usersReducer, { updateUser, deleteUser, loadUsers } from '../store/usersSlice';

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
  it('updates a user in the list', () => {
    const initialState = { list: [sampleUser], loading: false, error: null };
    const updated = { ...sampleUser, name: 'Updated Name' };
    const state = usersReducer(initialState, updateUser(updated));
    expect(state.list[0].name).toBe('Updated Name');
  });

  it('deletes a user from the list', () => {
    const initialState = { list: [sampleUser, { ...sampleUser, id: 2 }], loading: false, error: null };
    const state = usersReducer(initialState, deleteUser(1));
    expect(state.list).toHaveLength(1);
    expect(state.list[0].id).toBe(2);
  });

  it('handles loadUsers fulfilled', () => {
    const initialState = { list: [], loading: true, error: null };
    const state = usersReducer(initialState, {
      type: loadUsers.fulfilled.type,
      payload: [sampleUser],
    });
    expect(state.loading).toBe(false);
    expect(state.list).toHaveLength(1);
  });

  it('handles loadUsers rejected', () => {
    const initialState = { list: [], loading: true, error: null };
    const state = usersReducer(initialState, {
      type: loadUsers.rejected.type,
      payload: 'Network error',
    });
    expect(state.loading).toBe(false);
    expect(state.error).toBe('Network error');
  });
});
