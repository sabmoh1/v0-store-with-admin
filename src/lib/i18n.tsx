'use client';

import React, { createContext, useContext, useState, useMemo } from 'react';

type Lang = 'ru' | 'en';

const translations = {
  ru: {
    welcome: 'Добро пожаловать',
    subtitle: 'Ваш универсальный магазин специализированных серверов и инструментов.',
    category_all: 'Все',
    'category_control-panel': 'Панели управления',
    'category_apple-bot': 'Боты Apple',
    'category_game-bot': 'Игровые боты',
    'category_exploits': 'Эксплойты и ключи',
    'product_price': 'Цена: ${price}',
    purchase: 'Купить',
    footer_text: '© {year}. Все права защищены.',
    toggle_lang: 'Switch to English',
    login: 'Войти',
    register: 'Зарегистрироваться',
    account: 'Аккаунт',
    dashboard: 'Панель приборов',
    logout: 'Выйти',
    dashboard_title: 'Ваша панель приборов',
    purchase_history: 'История покупок',
    no_purchases: 'У вас пока нет покупок.',
    product: 'Продукт',
    price: 'Цена',
    date: 'Дата',
    payment_title: 'Завершить покупку',
    payment_for: 'Оплата за {productName}',
    payment_method: 'Способ оплаты',
    select_payment_method: 'Выберите способ оплаты',
    transaction_id: 'ID транзакции',
    payment_screenshot: 'Скриншот платежа',
    upload_file: 'Загрузить файл',
    contact_telegram: 'Для поддержки свяжитесь с нами в Telegram',
    verify_payment: 'Проверить платеж',
    verifying_payment: 'Проверка платежа...',
    payment_verified_success_title: 'Платеж подтвержден',
    payment_verified_success_desc: 'Ваша покупка прошла успешно! Товар добавлен в вашу панель.',
    payment_verified_fail_title: 'Ошибка верификации',
    payment_verified_fail_desc: 'Не удалось проверить ваш платеж. Пожалуйста, попробуйте еще раз или свяжитесь с поддержкой.',
    notes: 'Примечания',
    confidence: 'Уверенность',
    copy: 'Копировать',
    copied: 'Скопировано!',
    'Your Dashboard': 'Ваша панель',
    'View your purchase history and manage your account.': 'Просматривайте историю покупок и управляйте своим аккаунтом.',
  },
  en: {
    welcome: 'Welcome',
    subtitle: 'Your one-stop shop for specialized servers and tools.',
    category_all: 'All',
    'category_control-panel': 'Control Panels',
    'category_apple-bot': 'Apple Bots',
    'category_game-bot': 'Game Bots',
    'category_exploits': 'Exploits & Keys',
    'product_price': 'Price: ${price}',
    purchase: 'Purchase',
    footer_text: '© {year}. All rights reserved.',
    toggle_lang: 'Переключить на русский',
    login: 'Login',
    register: 'Register',
    account: 'Account',
    dashboard: 'Dashboard',
    logout: 'Logout',
    dashboard_title: 'Your Dashboard',
    purchase_history: 'Purchase History',
    no_purchases: 'You have no purchases yet.',
    product: 'Product',
    price: 'Price',
    date: 'Date',
    payment_title: 'Complete Purchase',
    payment_for: 'Payment for {productName}',
    payment_method: 'Payment Method',
    select_payment_method: 'Select a payment method',
    transaction_id: 'Transaction ID',
    payment_screenshot: 'Payment Screenshot',
    upload_file: 'Upload File',
    contact_telegram: 'For support, contact us on Telegram',
    verify_payment: 'Verify Payment',
    verifying_payment: 'Verifying payment...',
    payment_verified_success_title: 'Payment Verified',
    payment_verified_success_desc: 'Your purchase was successful! The item has been added to your dashboard.',
    payment_verified_fail_title: 'Verification Failed',
    payment_verified_fail_desc: 'We could not verify your payment. Please try again or contact support.',
    notes: 'Notes',
    confidence: 'Confidence',
    copy: 'Copy',
    copied: 'Copied!',
    'Your Dashboard': 'Your Dashboard',
    'View your purchase history and manage your account.': 'View your purchase history and manage your account.',
  },
};

type I18nContextType = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: keyof typeof translations.en, replacements?: Record<string, string | number>) => string;
};

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>('ru');

  const t = (key: keyof typeof translations.en, replacements?: Record<string, string | number>) => {
    let translation = translations[lang][key] || translations.en[key];
    if (replacements) {
        Object.keys(replacements).forEach(rKey => {
            translation = translation.replace(`{${rKey}}`, String(replacements[rKey]));
        });
    }
    return translation;
  };

  const value = useMemo(() => ({ lang, setLang, t }), [lang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (context === undefined) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
}
