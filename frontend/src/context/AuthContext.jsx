import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { api } from '../api.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('hll_user');
    return raw ? JSON.parse(raw) : null;
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('hll_token');
    if (token && !user) {
      api('/auth/me', { auth: true })
        .then((data) => {
          setUser(data.user);
          localStorage.setItem('hll_user', JSON.stringify(data.user));
        })
        .catch(() => {
          localStorage.removeItem('hll_token');
          localStorage.removeItem('hll_user');
        });
    }
  }, []);

  async function login(email, password) {
    setLoading(true);
    try {
      const data = await api('/auth/login', { method: 'POST', body: { email, password } });
      localStorage.setItem('hll_token', data.token);
      localStorage.setItem('hll_user', JSON.stringify(data.user));
      setUser(data.user);
      return data.user;
    } finally {
      setLoading(false);
    }
  }

  async function register(payload) {
    setLoading(true);
    try {
      const data = await api('/auth/register', { method: 'POST', body: payload });
      localStorage.setItem('hll_token', data.token);
      localStorage.setItem('hll_user', JSON.stringify(data.user));
      setUser(data.user);
      return data.user;
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    localStorage.removeItem('hll_token');
    localStorage.removeItem('hll_user');
    setUser(null);
  }

  const value = useMemo(() => ({ user, loading, login, register, logout }), [user, loading]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
}
