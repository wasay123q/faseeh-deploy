import { createContext, useState, useEffect } from 'react';
import axios from '../api/axios';
import { toast } from 'react-toastify';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      console.log('AuthContext - Loading user...');
      const token = localStorage.getItem('token');
      console.log('AuthContext - Token found:', !!token);
      
      if (token) {
        try {
          console.log('AuthContext - Making /auth/me request...');
          const { data } = await axios.get('/auth/me');
          console.log('AuthContext - User loaded:', data);
          setUser(data);
        } catch (error) {
          console.error('AuthContext - Error loading user:', error.response?.data || error.message);
          localStorage.removeItem('token');
          localStorage.removeItem('user');
        }
      } else {
        console.log('AuthContext - No token found');
      }
      setLoading(false);
    };
    loadUser();
  }, []);

  const register = async (userData) => {
    try {
      const { data } = await axios.post('/auth/register', userData);
      localStorage.setItem('token', data.token);
      setUser(data);
      toast.success('Registration successful!');
      return data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
      throw error;
    }
  };

  const login = async (credentials) => {
    try {
      console.log('AuthContext - Login attempt:', credentials);
      const { data } = await axios.post('/auth/login', credentials);
      console.log('AuthContext - Login response:', data);
      localStorage.setItem('token', data.token);
      setUser(data);
      toast.success('Login successful!');
      return data;
    } catch (error) {
      console.error('AuthContext - Login error:', error.response?.data || error.message);
      // Don't show toast here, let the component handle it
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    toast.success('Logged out successfully');
  };

  return (
    <AuthContext.Provider value={{ user, setUser, loading, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};