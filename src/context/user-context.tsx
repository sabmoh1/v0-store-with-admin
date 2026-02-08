'use client';

import type { Product } from '@/lib/types';
import React, { createContext, useContext, useState, useMemo } from 'react';

export type Purchase = {
  product: Product;
  purchaseDate: string;
};

type User = {
  name: string;
  loggedIn: boolean;
  purchases: Purchase[];
};

type UserContextType = {
  user: User;
  login: (name: string) => void;
  logout: () => void;
  addPurchase: (product: Product) => void;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

const defaultUser: User = {
  name: 'Guest',
  loggedIn: false,
  purchases: [],
};

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User>(defaultUser);

  const login = (name: string) => {
    setUser({ ...user, name, loggedIn: true });
  };

  const logout = () => {
    setUser(defaultUser);
  };

  const addPurchase = (product: Product) => {
    const newPurchase: Purchase = {
      product,
      purchaseDate: new Date().toISOString(),
    };
    setUser((prevUser) => ({
      ...prevUser,
      purchases: [...prevUser.purchases, newPurchase],
    }));
  };

  const value = useMemo(() => ({ user, login, logout, addPurchase }), [user]);

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}
