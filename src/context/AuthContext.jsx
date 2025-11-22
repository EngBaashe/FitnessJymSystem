import React, { createContext, useContext, useState } from 'react';
import { loginUser, registerUser, logoutUser, isTokenExpired } from '../api/Authapi.jsx';

const AuthContext = createContext(null);

const getStoredToken = () => {
  try {
    return localStorage.getItem('authToken');
  } catch {
    return null;
  }
};

const getStoredUser = () => {
  try {
    const user = localStorage.getItem('authUser');
    return user ? JSON.parse(user) : null;
  } catch {
    return null;
  }
};

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const storedToken = getStoredToken();
    const storedUser = getStoredUser();
    if (storedToken && storedUser && !isTokenExpired(storedToken)) {
      return storedUser;
    } else if (storedToken && isTokenExpired(storedToken)) {
      // Token expired, clear storage
      localStorage.removeItem('authToken');
      localStorage.removeItem('authUser');
    }
    return null;
  });

  const [token, setToken] = useState(() => {
    const storedToken = getStoredToken();
    const storedUser = getStoredUser();
    if (storedToken && storedUser && !isTokenExpired(storedToken)) {
      return storedToken;
    } else if (storedToken && isTokenExpired(storedToken)) {
      // Token expired, clear storage
      localStorage.removeItem('authToken');
      localStorage.removeItem('authUser');
    }
    return null;
  });

  const [loading] = useState(false);

  const login = async (email, password) => {
    try {
      const data = await loginUser(email, password);
      const { token: newToken, user: userData } = data;

      // Store in localStorage
      localStorage.setItem('authToken', newToken);
      localStorage.setItem('authUser', JSON.stringify(userData));

      // Update state
      setToken(newToken);
      setUser(userData);

      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const register = async (fullName, email, password) => {
    try {
      const data = await registerUser(fullName, email, password);
      const { token: newToken, user: userData } = data;

      // Store in localStorage
      localStorage.setItem('authToken', newToken);
      localStorage.setItem('authUser', JSON.stringify(userData));

      // Update state
      setToken(newToken);
      setUser(userData);

      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const logout = async () => {
    try {
      if (token) {
        await logoutUser(token);
      }
    } catch (error) {
      // Even if server logout fails, proceed with local logout
      console.warn('Server logout failed:', error);
    }

    // Clear localStorage
    localStorage.removeItem('authToken');
    localStorage.removeItem('authUser');

    // Clear state
    setToken(null);
    setUser(null);
  };

  const isAuthenticated = () => {
    return !!token && !!user && !isTokenExpired(token);
  };

  const updateUser = (updatedUserData) => {
    const newUser = { ...user, ...updatedUserData };
    setUser(newUser);
    localStorage.setItem('authUser', JSON.stringify(newUser));
  };

  const getAuthHeaders = () => {
    return token ? { Authorization: `Bearer ${token}` } : {};
  };

  const value = {
    user,
    token,
    loading,
    login,
    register,
    logout,
    updateUser,
    isAuthenticated,
    getAuthHeaders,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};

export { AuthProvider, useAuth };