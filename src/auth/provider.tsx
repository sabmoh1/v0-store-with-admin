'use client';
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { getSupabaseClient } from '@/lib/supabase';

export interface User {
  id: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  register: (id: string, password: string) => Promise<{ success: boolean; error?: string }>;
  login: (id: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const SESSION_KEY = 'shadow_market_session';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    try {
      const stored = localStorage.getItem(SESSION_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setUser({ id: parsed.id });
      }
    } catch {
      localStorage.removeItem(SESSION_KEY);
    } finally {
      setLoading(false);
    }
  }, []);

  const register = async (id: string, password: string): Promise<{ success: boolean; error?: string }> => {
    const sb = getSupabaseClient();
    const { data: existing } = await sb
      .from('users')
      .select('user_id')
      .eq('user_id', id)
      .maybeSingle();

    if (existing) {
      return { success: false, error: 'ID already taken.' };
    }

    const { error } = await sb
      .from('users')
      .insert({ user_id: id, password });

    if (error) {
      return { success: false, error: error.message };
    }

    localStorage.setItem(SESSION_KEY, JSON.stringify({ id }));
    setUser({ id });
    return { success: true };
  };

  const login = async (id: string, password: string): Promise<boolean> => {
    const sb = getSupabaseClient();
    const { data } = await sb
      .from('users')
      .select('user_id, password')
      .eq('user_id', id)
      .eq('password', password)
      .maybeSingle();

    if (data) {
      localStorage.setItem(SESSION_KEY, JSON.stringify({ id: data.user_id }));
      setUser({ id: data.user_id });
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
    router.push('/login');
  };

  const value = { user, loading, register, login, logout };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useUser() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useUser must be used within an AuthProvider');
  }
  return context;
}
