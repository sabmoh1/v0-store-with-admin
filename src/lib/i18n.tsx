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
    'category_info': 'Информация',
    'product_price': 'Цена: ${price}',
    purchase: 'Купить',
    footer_text: '© {year}. Все права защищены.',
    toggle_lang: 'Switch to English',
    login: 'Войти',
    register: 'Регистрация',
    'login_title': 'Аутентификация',
    'login_subtitle': 'Войдите, чтобы получить доступ к платформе.',
    'login_subtitle_id': 'Войдите, используя свой ID, чтобы получить доступ к платформе.',
    'login_success_title': 'Вход выполнен успешно',
    'login_fail_title': 'Ошибка входа',
    'login_fail_invalid_credentials': 'Неверный ID или пароль.',
    'register_title': 'Создать аккаунт',
    'register_subtitle': 'Заполните форму ниже, чтобы присоединиться.',
    'register_fail_title': 'Ошибка регистрации',
    'user_id': 'Идентификатор',
    'password': 'Пароль',
    'go_to_register': 'Нет аккаунта? Зарегистрируйтесь',
    'go_to_login': 'Уже есть аккаунт? Войдите',
    'create_account': 'Создать аккаунт',
    'create_account_success': 'Аккаунт успешно создан',
    account: 'Аккаунт',
    dashboard: 'Панель приборов',
    logout: 'Выйти',
    'logout_confirm_title': 'Вы уверены?',
    'logout_confirm_desc': 'Ваша учетная запись и вся информация будут потеряны, если вы выйдете из системы до завершения покупки или получения ваших покупок.',
    'logout_confirm_continue': 'Выйти',
    'logout_confirm_cancel': 'Отмена',
    'Your Dashboard': 'Ваша панель',
    'View your purchase history and manage your account.': 'Здесь будут отображаться ваши покупки и статус их проверки.',
    'no_purchases': 'У вас пока нет покупок.',
    purchase_history: 'История покупок',
    product: 'Продукт',
    price: 'Цена',
    date: 'Дата',
    payment_title: 'Завершить покупку',
    payment_for: 'Оплата за {productName}',
    payment_method: 'Способ оплаты',
    select_payment_method: 'Выберите способ оплаты',
    transaction_id: 'ID транзакции',
    payment_screenshot: 'Скриншот платежа',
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
    next_step: 'Далее',
    go_back: 'Назад',
    yes: 'Да',
    no: 'Нет',
    site_reason: 'Зачем вам этот сайт?',
    project_type: 'Для кого этот проект?',
    project_type_personal: 'Для себя',
    project_type_company: 'Для компании',
    project_type_friends: 'Для группы друзей',
    has_past_earnings: 'Вы зарабатывали деньги в этих областях?',
    is_goal_positive: 'Ваши намерения благие?',
    experience: 'Как долго вы в этой сфере?',
    discovery_source: 'Откуда вы узнали об этом сайте?',
  },
  en: {
    welcome: 'Welcome',
    subtitle: 'Your one-stop shop for specialized servers and tools.',
    category_all: 'All',
    'category_control-panel': 'Control Panels',
    'category_apple-bot': 'Apple Bots',
    'category_game-bot': 'Game Bots',
    'category_exploits': 'Exploits & Keys',
    'category_info': 'Information',
    'product_price': 'Price: ${price}',
    purchase: 'Purchase',
    footer_text: '© {year}. All rights reserved.',
    toggle_lang: 'Переключить на русский',
    login: 'Login',
    register: 'Register',
    'login_title': 'Authentication',
    'login_subtitle': 'Login to access the platform.',
    'login_subtitle_id': 'Login using your ID to access the platform.',
    'login_success_title': 'Login successful',
    'login_fail_title': 'Login failed',
    'login_fail_invalid_credentials': 'Invalid ID or password.',
    'register_title': 'Create Account',
    'register_subtitle': 'Fill the form below to join.',
    'register_fail_title': 'Registration failed',
    'user_id': 'ID',
    'password': 'Password',
    'go_to_register': 'No account? Register',
    'go_to_login': 'Already have an account? Login',
    'create_account': 'Create Account',
    'create_account_success': 'Account created successfully',
    account: 'Account',
    dashboard: 'Dashboard',
    logout: 'Logout',
    'logout_confirm_title': 'Are you sure?',
    'logout_confirm_desc': 'Your account and all your information will be lost if you log out before completing a purchase or getting your purchases.',
    'logout_confirm_continue': 'Logout',
    'logout_confirm_cancel': 'Cancel',
    'Your Dashboard': 'Your Dashboard',
    'View your purchase history and manage your account.': 'Your purchases and their verification status will be displayed here.',
    'no_purchases': 'You have no purchases yet.',
    purchase_history: 'Purchase History',
    product: 'Product',
    price: 'Price',
    date: 'Date',
    payment_title: 'Complete Purchase',
    payment_for: 'Payment for {productName}',
    payment_method: 'Payment Method',
    select_payment_method: 'Select a payment method',
    transaction_id: 'Transaction ID',
    payment_screenshot: 'Payment Screenshot',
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
    next_step: 'Next',
    go_back: 'Back',
    yes: 'Yes',
    no: 'No',
    site_reason: 'Why do you need this site?',
    project_type: 'Who is this project for?',
    project_type_personal: 'For yourself',
    project_type_company: 'For a company',
    project_type_friends: 'For a group of friends',
    has_past_earnings: 'Have you made money in these fields?',
    is_goal_positive: 'Are your intentions good?',
    experience: 'How long have you been in this field?',
    discovery_source: 'Where did you get this site from?',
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
