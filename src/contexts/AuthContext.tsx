'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../services/api';
import { User } from '../types/locadora';

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (email: string, senha: string) => Promise<void>;
  register: (nome: string, email: string, senha: string) => Promise<void>;
  logout: () => void;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

function parseJwt(token: string): any {
  try {
    return JSON.parse(atob(token.split('.')[1]));
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');

    if (savedToken) {
      const payload = parseJwt(savedToken);
      setToken(savedToken);

      if (savedUser) {
        setUser(JSON.parse(savedUser));
      } else if (payload) {
        const role = payload.role || 'CLIENTE';
        setUser({
          id: payload.sub || payload.id,
          email: payload.email || '',
          nome: payload.nome || (role === 'ADMIN' ? 'Admin' : 'Cliente'),
          role,
        });
      }
    }
  }, []);

  const login = async (email: string, senha: string) => {
    const res = await api.login({ email, senha });
    const payload = parseJwt(res.access_token);
    const role = res.user?.role || payload?.role || 'CLIENTE';

    const userData: User = {
      id: res.user?.id || payload?.sub || payload?.id,
      email: res.user?.email || payload?.email || email,
      nome: res.user?.nome || payload?.nome || email.split('@')[0],
      role,
    };

    localStorage.setItem('token', res.access_token);
    localStorage.setItem('user', JSON.stringify(userData));
    setToken(res.access_token);
    setUser(userData);
  };

  const register = async (nome: string, email: string, senha: string) => {
    await api.register({ nome, email, senha });
    await login(email, senha);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  };

  const isAdmin = user?.role === 'ADMIN';

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout, isAdmin }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);