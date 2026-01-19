import api from './api';

// Helper to get JWT token from localStorage
export const getAuthToken = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('token');
  }
  return null;
};

export async function login(email: string, password: string) {
  const res = await api.post('/auth/login', { email, password });

  if (!res.data) {
    throw new Error('Login failed');
  }

  // Store token in localStorage if received in response
  if (res.data.access_token) {
    localStorage.setItem('token', res.data.access_token);
  }

  return res.data;
}

export async function register(name: string, email: string, password: string) {
  const res = await api.post('/auth/register', { name, email, password });

  if (!res.data) {
    throw new Error('Registration failed');
  }

  // Store token in localStorage if received in response
  if (res.data.access_token) {
    localStorage.setItem('token', res.data.access_token);
  }

  return res.data;
}

export async function getGhlStatus() {
  const res = await api.get('/oauth/status');
  
  if (!res.data) {
    throw new Error('Failed to get GHL status');
  }

  return res.data;
}

export async function disconnectGhl() {
  const res = await api.delete('/oauth/disconnect');

  // The disconnect endpoint returns NO_CONTENT (204), so res.data will be empty
  // Just check if the request was successful
  if (res.status !== 204 && res.status !== 200) {
    throw new Error('Failed to disconnect GHL');
  }

  return true;
}

interface ContactData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  gender: string;
  address1: string;
  city: string;
  state: string;
  postalCode: string;
}


export async function createContact(data: ContactData) {
  const res = await api.post('/contacts', data);

  if (!res.data) {
    throw new Error('Failed to create contact');
  }

  return res.data;
}

export async function getContacts() {
  const res = await api.get('/contacts');

  if (!res.data) {
    throw new Error('Failed to get contacts');
  }

  return res.data;
}

export async function getUserProfile() {
  const res = await api.get('/auth/profile');

  if (!res.data) {
    throw new Error('Failed to get user profile');
  }

  return res.data;
}

export function logout() {
  localStorage.removeItem('token');
  window.location.href = '/login';
}
