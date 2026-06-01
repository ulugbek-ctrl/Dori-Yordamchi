import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem('doribot_user');
    if (saved) setUser(JSON.parse(saved));
  }, []);

  const login = (userData, token) => {
    localStorage.setItem('doribot_user', JSON.stringify(userData));
    localStorage.setItem('doribot_token', token);
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('doribot_user');
    localStorage.removeItem('doribot_token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
