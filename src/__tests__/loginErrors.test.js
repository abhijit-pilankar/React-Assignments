import { getLoginErrorMessage } from '../utils/loginErrors';

describe('getLoginErrorMessage', () => {
  it('returns Invalid Login for invalid credentials', () => {
    expect(getLoginErrorMessage({ isInvalidLogin: true })).toBe('Invalid Login');
  });

  it('returns generic message for other errors', () => {
    expect(getLoginErrorMessage(new Error('network'))).toBe('Unable to login. Please try again.');
  });
});
