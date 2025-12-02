import React, { createContext, useContext, useEffect, useState } from 'react';
import { loginService, signupService, getMeService } from '../services/authService';
export interface User { id: string; name: string; email: string; }

interface AuthCtx {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
}
const AuthContext = createContext<AuthCtx>({
  user: null,
  token: null,
  isAuthenticated: false,
  login: async () => {},
  signup: async () => {},
  logout: () => {},
  loading: false,
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // On load, restore from localStorage and validate
  useEffect(() => {
    const t = localStorage.getItem('bb_token');
    setToken(t);
    if (t) {
      getMeService().then(res => setUser(res.user)).catch(() => {
        setUser(null);
        setToken(null);
        localStorage.removeItem('bb_token');
      }).finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    const res = await loginService(email, password);
    localStorage.setItem('bb_token', res.token);
    setToken(res.token);
    setUser(res.user);
    setLoading(false);
  };
  const signup = async (name: string, email: string, password: string) => {
    setLoading(true);
    await signupService(name, email, password);
    setLoading(false);
  };
  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('bb_token');
  };

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated: !!token, login, signup, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  return useContext(AuthContext);
}
