process.env.VITE_MOCK_AUTH = 'true';

import { fetchUserById, login } from '../services/api';

jest.mock('axios', () => ({
  get: jest.fn(),
  post: jest.fn(),
}));

import axios from 'axios';
import { getAvatarUrl, formatAddress } from '../utils/avatar';

describe('api service', () => {
  it('returns token for valid mock credentials', async () => {
    const result = await login('user', 'password');
    expect(result.access_token).toBeDefined();
  });

  it('throws Invalid Login for wrong credentials', async () => {
    await expect(login('wrong', 'creds')).rejects.toMatchObject({
      message: 'Invalid Login',
      isInvalidLogin: true,
    });
  });
});

describe('fetchUserById', () => {
  it('requests a single user from JSON Placeholder', async () => {
    axios.get.mockResolvedValue({ data: { id: 1, name: 'Test' } });
    const user = await fetchUserById(1);
    expect(axios.get).toHaveBeenCalledWith('https://jsonplaceholder.typicode.com/users/1');
    expect(user.name).toBe('Test');
  });
});

describe('avatar utils', () => {
  it('builds dicebear avatar url from username', () => {
    expect(getAvatarUrl('Bret')).toBe(
      'https://avatars.dicebear.com/v2/avataaars/Bret.svg?options[mood][]=happy',
    );
  });

  it('formats address fields', () => {
    const formatted = formatAddress({
      street: 'Main St',
      suite: 'Apt 1',
      city: 'Boston',
      zipcode: '02101',
    });
    expect(formatted).toContain('Main St');
    expect(formatted).toContain('Boston');
  });
});
