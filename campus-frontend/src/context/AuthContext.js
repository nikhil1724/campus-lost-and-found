import React, { createContext, useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [token, setToken] = useState();
  const [user, setUser] = useState();
  const [loading, setLoading] = useState(true);

  const normalizeUser = (data) => {
    if (!data) return { username: 'User' };
    return {
      id: data.id,
      name: data.name || '',
      username: data.username || data.name || data.rollNo || data.email || 'User',
      email: data.email,
      rollNo: data.rollNo,
      role: data.role
    };
  };

  const parseJwtFallbackUser = (jwtToken) => {
    try {
      const payload = JSON.parse(atob(jwtToken.split('.')[1]));
      return normalizeUser({
        name: payload.name,
        username: payload.username || payload.sub || payload.email || payload.rollNo,
        email: payload.email,
        rollNo: payload.rollNo,
        role: payload.role || payload.authorities?.[0]?.replace('ROLE_', '')
      });
    } catch (e) {
      return { username: 'User' };
    }
  };

  const fetchCurrentUser = useCallback(async () => {
    try {
      const response = await api.get('/auth/me');
      if (response?.data?.user) {
        setUser(normalizeUser(response.data.user));
      }
    } catch (e) {
      const status = e?.response?.status;
      if (status === 401 || status === 403 || status === 404) {
        setToken(null);
        setUser(null);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
      }
    }
  }, [navigate]);

  // simulate initial load from storage
  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');
    if (storedToken) {
      setToken(storedToken);
    }
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error('Failed to parse user data', e);
      }
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!token) return;
    fetchCurrentUser();
  }, [token, fetchCurrentUser]);

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
  }, [token]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [user]);

  const login = (data) => {
    // data might be just a token string or an object with token and user info
    if (typeof data === 'string') {
      setToken(data);
      setUser(parseJwtFallbackUser(data));
    } else {
      setToken(data.token || data);
      if (data.user) {
        setUser(normalizeUser(data.user));
      } else if (data.username || data.email || data.rollNo) {
        setUser(normalizeUser(data));
      } else {
        setUser(parseJwtFallbackUser(data.token || data));
      }
    }
    navigate('/dashboard');
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    navigate('/login');
  };

  return (
    <AuthContext.Provider value={{ token, user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
