import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';
const AuthContext = createContext(null);
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); const [loading, setLoading] = useState(true);
  useEffect(() => { const token = localStorage.getItem('accessToken'); const stored = localStorage.getItem('user'); if (token && stored) { try { setUser(JSON.parse(stored)); } catch { localStorage.clear(); } } setLoading(false); }, []);
  const login = async (email, password) => { const { data } = await api.post('/auth/login', { email, password }); const u = data.data; localStorage.setItem('accessToken', u.accessToken); localStorage.setItem('refreshToken', u.refreshToken); const safe = { ...u }; delete safe.accessToken; delete safe.refreshToken; localStorage.setItem('user', JSON.stringify(safe)); setUser(safe); return safe; };
  const register = async (name, email, password) => { const { data } = await api.post('/auth/register', { name, email, password }); const u = data.data; localStorage.setItem('accessToken', u.accessToken); localStorage.setItem('refreshToken', u.refreshToken); const safe = { ...u }; delete safe.accessToken; delete safe.refreshToken; localStorage.setItem('user', JSON.stringify(safe)); setUser(safe); return safe; };
  const logout = async () => { try { await api.post('/auth/logout'); } catch {} localStorage.clear(); setUser(null); };
  const updateUser = (updates) => { const updated = { ...user, ...updates }; setUser(updated); localStorage.setItem('user', JSON.stringify(updated)); };
  return <AuthContext.Provider value={{ user, loading, login, register, logout, updateUser }}>{children}</AuthContext.Provider>;
};
export const useAuth = () => { const ctx = useContext(AuthContext); if (!ctx) throw new Error('useAuth must be inside AuthProvider'); return ctx; };
