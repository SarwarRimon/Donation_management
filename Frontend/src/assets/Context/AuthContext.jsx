import React, { createContext, useState, useEffect, useContext } from 'react'; // Import useContext
import { useNavigate } from 'react-router-dom';  // This is okay as long as BrowserRouter wraps the App component

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext); // useContext is now properly imported
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const navigate = useNavigate();

  const login = (token) => {
    // Store token and set isAuthenticated to true
    localStorage.setItem('token', token);
    setIsAuthenticated(true);
  };

  const logout = () => {
    // Clear token and set isAuthenticated to false
    localStorage.removeItem('token');
    setIsAuthenticated(false);

    // Redirect to login page after logout
    navigate('/login');
  };

  useEffect(() => {
    // Check if the user is authenticated based on the stored token
    const token = localStorage.getItem('token');
    if (token) {
      setIsAuthenticated(true);
    }
  }, []);

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
