// Placeholder for authentication hook
import { useState, useEffect } from 'react';

export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<{ name: string; role: string; plan: string } | null>(null);

  useEffect(() => {
    // Check token logic here
    const token = localStorage.getItem('kolix_token');
    if (token) {
      setIsAuthenticated(true);
      setUser({ name: 'Admin', role: 'admin', plan: 'pro' });
    }
  }, []);

  const login = () => {
    localStorage.setItem('kolix_token', 'demo_token');
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem('kolix_token');
    setIsAuthenticated(false);
  };

  return { isAuthenticated, user, login, logout };
};
