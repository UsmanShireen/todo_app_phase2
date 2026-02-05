import React, { createContext, useContext, useReducer } from 'react';

const AuthContext = createContext();

const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN_START':
      return { ...state, loading: true, error: null };
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        loading: false,
        authenticated: true,
        user: action.payload.user,
        token: action.payload.token
      };
    case 'LOGIN_FAILURE':
      return { ...state, loading: false, error: action.payload };
    case 'LOGOUT':
      return { ...state, authenticated: false, user: null, token: null };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    default:
      return state;
  }
};

const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, {
    authenticated: false,
    user: null,
    token: null,
    loading: false,
    error: null,
  });

  // Check for existing token on initial load
  React.useEffect(() => {
    const token = localStorage.getItem('jwt_token');
    if (token) {
      try {
        // Decode token to get user info (simplified)
        const tokenPayload = JSON.parse(atob(token.split('.')[1]));
        dispatch({
          type: 'LOGIN_SUCCESS',
          payload: {
            user: { id: tokenPayload.userId, email: tokenPayload.email },
            token
          }
        });
      } catch (error) {
        console.error('Error decoding token', error);
        localStorage.removeItem('jwt_token');
      }
    }
  }, []);

  const login = async (email, password) => {
    dispatch({ type: 'LOGIN_START' });

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        const { token, user } = data;
        localStorage.setItem('jwt_token', token);

        // Store user ID in localStorage for API calls
        try {
          if (token) {
            const payload = JSON.parse(atob(token.split('.')[1]));
            const userId = payload.user_id || payload.userId || payload.sub || '1';
            localStorage.setItem('user_id', userId);
          }
        } catch (e) {
          console.error('Error storing user ID:', e);
        }

        dispatch({
          type: 'LOGIN_SUCCESS',
          payload: { user, token }
        });
        return { success: true };
      } else {
        throw new Error(data.error || 'Login failed');
      }
    } catch (error) {
      dispatch({
        type: 'LOGIN_FAILURE',
        payload: error.message
      });
      return { success: false, error: error.message };
    }
  };

  const logout = () => {
    localStorage.removeItem('jwt_token');
    dispatch({ type: 'LOGOUT' });
  };

  const signup = async (name, email, password) => {
    dispatch({ type: 'LOGIN_START' });

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/auth/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        const { token, user } = data;
        localStorage.setItem('jwt_token', token);

        // Store user ID in localStorage for API calls
        try {
          if (token) {
            const payload = JSON.parse(atob(token.split('.')[1]));
            const userId = payload.user_id || payload.userId || payload.sub || '1';
            localStorage.setItem('user_id', userId);
          }
        } catch (e) {
          console.error('Error storing user ID:', e);
        }

        dispatch({
          type: 'LOGIN_SUCCESS',
          payload: { user, token }
        });
        return { success: true };
      } else {
        throw new Error(data.error || 'Signup failed');
      }
    } catch (error) {
      dispatch({
        type: 'LOGIN_FAILURE',
        payload: error.message
      });
      return { success: false, error: error.message };
    }
  };

  const value = {
    ...state,
    login,
    logout,
    signup,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export { AuthProvider, useAuth };