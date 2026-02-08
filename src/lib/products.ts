import type { Product, PaymentMethod } from './types';

export const products: Product[] = [
  {
    id: 'cp-special-deposit',
    name: { en: 'Special Broadcasts', ru: 'Специальные трансляции' },
    description: { en: 'Advanced control panel with unique deposit features.', ru: 'Расширенная панель управления с уникальными функциями депозита.' },
    price: 410,
    category: 'control-panel',
  },
  {
    id: 'cp-new-special',
    name: { en: 'Private Platform', ru: 'Частная платформа' },
    description: { en: 'Latest generation special platform for full control.', ru: 'Специальная платформа последнего поколения для полного контроля.' },
    price: 860,
    category: 'control-panel',
  },
  {
    id: 'apple-bot',
    name: { en: 'Apple Bot Server', ru: 'Сервер Apple Bot' },
    description: { en: 'High-performance server for the Apple Bot.', ru: 'Высокопроизводительный сервер для Apple Bot.' },
    price: 365,
    category: 'apple-bot',
  },
  {
    id: 'crash-bot',
    name: { en: 'Crash Bot Server', ru: 'Сервер Crash Bot' },
    description: { en: 'Reliable server for running the Crash game bot.', ru: 'Надежный сервер для запуска игрового бота Crash.' },
    price: 350,
    category: 'game-bot',
  },
  {
    id: 'gold-bot',
    name: { en: 'Gold Bot Server', ru: 'Сервер Gold Bot' },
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
    id: 'exploit-casino',
    name: { en: 'Casino Exploit Pack', ru: 'Пакет эксплойтов для казино' },
    description: { en: 'Vulnerabilities for various online casino game algorithms.', ru: 'Уязвимости для алгоритмов различных онлайн-казино.' },
    price: 1250,
    category: 'exploits',
  },
  {
    id: 'lifetime-keys-support',
    name: { en: 'Support Server Lifetime Keys', ru: 'Пожизненные ключи для сервера поддержки' },
    description: { en: 'A single key for lifetime access to our technical support server.', ru: 'Один ключ для пожизненного доступа к нашему серверу технической поддержки.' },
    price: 999,
    category: 'exploits',
  },
   {
    id: 'agency-info',
    name: { en: 'Corporate Agency Intel', ru: 'Данные о корпоративных агентствах' },
    description: { en: 'Leaked special information about corporate agencies and structures.', ru: 'Утечка специальной информации о корпоративных агентствах и структурах.' },
    price: 75,
    category: 'info',
  },
];

export const paymentMethods: PaymentMethod[] = [
    { name: 'USDT TRC', address: 'TLi9WnFGkLvGSckuksKghEJ9Vk6vTVgU5V' },
    { name: 'BTC BSC', address: '0xbf25deca6c5046759059ccf4a7233bb1d9ce6f9d' },
    { name: 'USDT ERC', address: '0xbf25deca6c5046759059ccf4a7233bb1d9ce6f9d' },
    { name: 'BNB BSC', address: '0xbf25deca6c5046759059ccf4a7233bb1d9ce6f9d' },
    { name: 'Solana BSC', address: '0xbf25deca6c5046759059ccf4a7233bb1d9ce6f9d' },
];
