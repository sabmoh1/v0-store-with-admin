import type React from 'react';

export type Product = {
  id: string;
  name: {
    en: string;
    ru: string;
  };
  description: {
    en: string;
    ru: string;
  };
  price: number;
  category: 'control-panel' | 'apple-bot' | 'game-bot' | 'exploits' | 'info';
};

export type PaymentMethod = {
  name: string;
  address: string;
};
