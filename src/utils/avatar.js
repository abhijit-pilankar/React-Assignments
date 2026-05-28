export function getAvatarUrl(username) {
  return `https://avatars.dicebear.com/v2/avataaars/${username}.svg?options[mood][]=happy`;
}

export function formatAddress(address) {
  if (!address) return '';
  const { street, suite, city, zipcode } = address;
  return `${street}, ${suite}, ${city} ${zipcode}`;
}
