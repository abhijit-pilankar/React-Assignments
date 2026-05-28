export function getLoginErrorMessage(error) {
  if (error?.isInvalidLogin) {
    return 'Invalid Login';
  }
  return 'Unable to login. Please try again.';
}
