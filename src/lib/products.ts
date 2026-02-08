import type { Product, PaymentMethod } from './types';

export const products: Product[] = [
  {
    id: 'cp-special-deposit',
    name: { en: 'Special Broadcasts', ru: 'إذاعات خاصة' },
    description: { en: 'Advanced control panel with unique deposit features.', ru: 'Продвинутая панель управления с уникальными функциями депозита.' },
    price: 410,
    category: 'control-panel',
  },
  {
    id: 'cp-new-special',
    name: { en: 'Private Platform', ru: 'منصة خاصة' },
    description: { en: 'Latest generation special platform for full control.', ru: 'Специальная платформа последнего поколения для полного контроля.' },
    price: 860,
    category: 'control-panel',
  },
  {
    id: 'apple-bot',
    name: { en: 'Apple Bot Server', ru: 'Сервер бота Apple' },
    description: { en: 'High-performance server for the Apple Bot.', ru: 'Высокопроизводительный сервер для бота Apple.' },
    price: 365,
    category: 'apple-bot',
  },
  {
    id: 'crash-bot',
    name: { en: 'Crash Bot Server', ru: 'Сервер бота Crash' },
    description: { en: 'Reliable server for running the Crash game bot.', ru: 'Надежный сервер для запуска игрового бота Crash.' },
    price: 350,
    category: 'game-bot',
  },
  {
    id: 'gold-bot',
    name: { en: 'Gold Bot Server', ru: 'Сервер бота Gold' },
    description: { en: 'Optimized server for the Gold farming bot.', ru: 'Оптимизированный сервер для бота по фарму золота.' },
    price: 290,
    category: 'game-bot',
  },
  {
    id: 'chicken-mystake',
    name: { en: 'Chicken Mystake Bot Server', ru: 'Сервер бота Chicken Mystake' },
    description: { en: 'Dedicated server for the Chicken Mystake game.', ru: 'Выделенный сервер для игры Chicken Mystake.' },
    price: 150,
    category: 'game-bot',
  },
  {
    id: 'mines-1win',
    name: { en: 'Mines 1win Bot', ru: 'Бот Mines 1win' },
    description: { en: 'Specialized bot for the Mines game on 1win.', ru: 'Специализированный бот для игры Mines на 1win.' },
    price: 210,
    category: 'game-bot',
  },
  {
    id: 'exploit-kit-0day',
    name: { en: '0-Day Exploit Kit', ru: 'مجموعة ثغرات 0-Day' },
    description: { en: 'Full kit of undisclosed 0-day vulnerabilities for various platforms.', ru: 'مجموعة كاملة من ثغرات اليوم صفر غير المفصح عنها لمنصات مختلفة.' },
    price: 1250,
    category: 'exploits',
  },
  {
    id: 'lifetime-keys',
    name: { en: 'Lifetime Access Keys', ru: 'مفاتيح وصول مدى الحياة' },
    description: { en: 'A single key for lifetime access to all current and future tools.', ru: 'مفتاح واحد للوصول مدى الحياة إلى جميع أدواتنا الحالية والمستقبلية.' },
    price: 999,
    category: 'exploits',
  },
];

export const paymentMethods: PaymentMethod[] = [
    { name: 'USDT TRC', address: 'TLi9WnFGkLvGSckuksKghEJ9Vk6vTVgU5V' },
    { name: 'BTC BSC', address: '0xbf25deca6c5046759059ccf4a7233bb1d9ce6f9d' },
    { name: 'USDT ERC', address: '0xbf25deca6c5046759059ccf4a7233bb1d9ce6f9d' },
    { name: 'BNB BSC', address: '0xbf25deca6c5046759059ccf4a7233bb1d9ce6f9d' },
    { name: 'Solana BSC', address: '0xbf25deca6c5046759059ccf4a7233bb1d9ce6f9d' },
];
