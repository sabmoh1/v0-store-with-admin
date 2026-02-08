'use client';
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';

export interface User {
  id: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  register: (id: string, password: string) => boolean;
  login: (id: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'user_account';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (storedUser) {
        const userData = JSON.parse(storedUser);
        setUser({ id: userData.id });
      }
    } catch (error) {
      console.error("Failed to parse user from local storage", error);
      localStorage.removeItem(LOCAL_STORAGE_KEY);
    } finally {
        setLoading(false);
    }
  }, []);

  const register = (id: string, password: string): boolean => {
     try {
      // For this simple system, registering overwrites any existing "account".
      const newUser = { id, password }; 
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newUser));
      setUser({ id });
      return true;
    } catch (error) {
      console.error("Failed to register user in local storage", error);
      return false;
    }
  };

  const login = (id: string, password: string): boolean => {
    try {
        const storedUser = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (storedUser) {
            const userData = JSON.parse(storedUser);
            if (userData.id === id && userData.password === password) {
                setUser({ id: userData.id });
                return true;
            }
        }
        return false;
    } catch(error) {
        console.error("Login failed", error);
        return false;
    }
  };

  const logout = () => {
    try {
        localStorage.removeItem(LOCAL_STORAGE_KEY);
        setUser(null);
        router.push('/login');
    } catch (error) {
        console.error("Logout failed", error);
    }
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
