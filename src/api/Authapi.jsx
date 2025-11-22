// Authentication API functions
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const loginUser = async (email, password) => {
  try {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  } catch (error) {
    const message = error.response?.data?.message || 'Login failed';
    throw new Error(message);
  }
};

export const registerUser = async (fullName, email, password) => {
  try {
    const response = await api.post('/auth/register', { fullName, email, password });
    return response.data;
  } catch (error) {
    const message = error.response?.data?.message || 'Registration failed';
    throw new Error(message);
  }
};

export const refreshToken = async (token) => {
  try {
    const response = await api.post('/auth/refresh', {}, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    return response.data;
  } catch {
    throw new Error('Token refresh failed');
  }
};

export const logoutUser = async (token) => {
  try {
    await api.post('/auth/logout', {}, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    return true;
  } catch {
    // Even if logout fails on server, we allow local logout
    return true;
  }
};

// Utility function to check if token is expired
export const isTokenExpired = (token) => {
  if (!token) return true;

  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    const currentTime = Date.now() / 1000;
    return payload.exp < currentTime;
  } catch {
    return true;
  }
};