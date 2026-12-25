// src/context/AuthContext.js
import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { authAPI, notificationsAPI } from '../services/api';
import socketService from '../services/socket';
import toast from 'react-hot-toast';

const AuthContext = createContext();

const normalizeUser = (user) => {
  if (!user) return null;
  const normalizedId = user.id || user._id;
  return {
    ...user,
    id: normalizedId,
    _id: user._id || normalizedId
  };
};

const initialState = {
  user: null,
  token: localStorage.getItem('token'),
  loading: true,
  error: null,
  unreadCount: 0
};

const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        user: normalizeUser(action.payload.user),
        token: action.payload.token,
        loading: false,
        error: null
      };
    case 'LOGIN_FAILURE':
      return {
        ...state,
        user: null,
        token: null,
        loading: false,
        error: action.payload,
        unreadCount: 0
      };
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        token: null,
        loading: false,
        error: null,
        unreadCount: 0
      };
    case 'SET_LOADING':
      return {
        ...state,
        loading: action.payload
      };
    case 'UPDATE_PROFILE':
      return {
        ...state,
        user: normalizeUser({ ...state.user, ...action.payload })
      };
    case 'SET_UNREAD_COUNT':
      return {
        ...state,
        unreadCount: action.payload
      };
    case 'INCREMENT_UNREAD':
      return {
        ...state,
        unreadCount: state.unreadCount + 1
      };
    default:
      return state;
  }
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  const refreshUnreadCount = useCallback(async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      dispatch({ type: 'SET_UNREAD_COUNT', payload: 0 });
      return;
    }
    try {
      const res = await notificationsAPI.getUnreadCount();
      dispatch({ type: 'SET_UNREAD_COUNT', payload: res.data.count || 0 });
    } catch {
      // Silently ignore badge refresh failures
    }
  }, []);

  const setupSocket = useCallback((token) => {
    const socket = socketService.connect(token);
    if (socket) {
      socket.off('new_notification');
      socket.on('new_notification', (notification) => {
        dispatch({ type: 'INCREMENT_UNREAD' });
        toast(notification.message || notification.title, {
          icon: '🔔',
          duration: 5000,
          style: {
            background: '#0b0f19',
            color: '#fff',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '12px',
          }
        });
      });
    }
  }, []);

  const persistSession = useCallback((token, user) => {
    const normalized = normalizeUser(user);
    localStorage.setItem('token', token);
    if (normalized?.id) {
      localStorage.setItem('userId', normalized.id);
    }
    dispatch({
      type: 'LOGIN_SUCCESS',
      payload: { user: normalized, token }
    });
    setupSocket(token);
    refreshUnreadCount();
  }, [setupSocket, refreshUnreadCount]);

  useEffect(() => {
    const initializeAuth = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const response = await authAPI.getProfile();
          const user = normalizeUser(response.data);
          if (user?.id) {
            localStorage.setItem('userId', user.id);
          }
          dispatch({
            type: 'LOGIN_SUCCESS',
            payload: { user, token }
          });
          setupSocket(token);
          refreshUnreadCount();
        } catch {
          localStorage.removeItem('token');
          localStorage.removeItem('userId');
          dispatch({ type: 'LOGIN_FAILURE', payload: 'Invalid token' });
        }
      } else {
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    };

    initializeAuth();
  }, [setupSocket, refreshUnreadCount]);

  const login = async (credentials) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const response = await authAPI.login(credentials);
      const { token, user } = response.data;
      persistSession(token, user);
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.error || 'Login failed';
      dispatch({ type: 'LOGIN_FAILURE', payload: message });
      return { success: false, error: message };
    }
  };

  const register = async (userData) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const response = await authAPI.register(userData);
      const { token, user } = response.data;
      persistSession(token, user);
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.error || 'Registration failed';
      dispatch({ type: 'LOGIN_FAILURE', payload: message });
      return { success: false, error: message };
    }
  };

  const googleLogin = async (credential) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const response = await authAPI.googleLogin(credential);
      const { token, user } = response.data;
      persistSession(token, user);
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.error || 'Google sign-in failed';
      dispatch({ type: 'LOGIN_FAILURE', payload: message });
      return { success: false, error: message };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    socketService.disconnect();
    dispatch({ type: 'LOGOUT' });
  };

  const updateProfile = (profileData) => {
    dispatch({
      type: 'UPDATE_PROFILE',
      payload: profileData
    });
    return { success: true };
  };

  return (
    <AuthContext.Provider value={{
      ...state,
      login,
      register,
      googleLogin,
      logout,
      updateProfile,
      refreshUnreadCount
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
