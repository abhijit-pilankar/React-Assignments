import axios from 'axios';
import { getAccessToken } from '../utils/storage';

const JSON_PLACEHOLDER_URL = 'https://jsonplaceholder.typicode.com/users';
const HBAUTH_BASE = 'https://hbauth.herokuapp.com';

const useMockAuth = process.env.VITE_MOCK_AUTH === 'true';

const MOCK_CREDENTIALS = { username: 'user', password: 'password' };
const MOCK_TOKEN = 'mock-jwt-token-for-local-development';

let cachedMockUsers = null;

async function fetchJsonPlaceholderUsers() {
  const { data } = await axios.get(JSON_PLACEHOLDER_URL);
  return data;
}

async function getMockUsers() {
  if (!cachedMockUsers) {
    cachedMockUsers = await fetchJsonPlaceholderUsers();
  }
  return cachedMockUsers;
}

export async function login(username, password) {
  if (useMockAuth) {
    if (username === MOCK_CREDENTIALS.username && password === MOCK_CREDENTIALS.password) {
      return { access_token: MOCK_TOKEN };
    }
    const error = new Error('Invalid Login');
    error.isInvalidLogin = true;
    throw error;
  }

  try {
    const { data } = await axios.post(`${HBAUTH_BASE}/login`, { username, password });
    return data;
  } catch (err) {
    if (err.response?.status === 401 || err.response?.status === 400) {
      const error = new Error('Invalid Login');
      error.isInvalidLogin = true;
      throw error;
    }
    throw err;
  }
}

export async function fetchUsers() {
  const token = getAccessToken();

  if (useMockAuth) {
    if (token !== MOCK_TOKEN) {
      const error = new Error('Unauthorized');
      error.status = 401;
      throw error;
    }
    return getMockUsers();
  }

  const { data } = await axios.get(`${HBAUTH_BASE}/users`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return data;
}

export async function fetchPublicUsers() {
  const { data } = await axios.get(JSON_PLACEHOLDER_URL);
  return data;
}

/** Fetch a single user by id (JSON Placeholder; works in mock and public flows). */
export async function fetchUserById(userId) {
  const { data } = await axios.get(`${JSON_PLACEHOLDER_URL}/${userId}`);
  return data;
}
