import type { Product, PaymentMethod } from './types';
import { 
    AppleBotIcon, 
    CrashBotIcon, 
    GoldBotIcon, 
    ChickenBotIcon, 
    MinesBotIcon,
    ControlPanelIcon
} from './icons';

export const products: Product[] = [
  {
    id: 'cp-special-deposit',
    name: { en: 'Control Panel with Special Deposit', ru: 'Панель управления с особым депозитом' },
    description: { en: 'Advanced control panel with unique deposit features.', ru: 'Продвинутая панель управления с уникальными функциями депозита.' },
    price: 250,
    category: 'control-panel',
    Icon: ControlPanelIcon,
  },
  {
    id: 'cp-new-special',
    name: { en: 'New Special Control Panel', ru: 'Новая специальная панель управления' },
    description: { en: 'Latest generation special platform for full control.', ru: 'Специальная платформа последнего поколения для полного контроля.' },
    price: 350,
    category: 'control-panel',
    Icon: ControlPanelIcon,
  },
  {
    id: 'apple-bot',
    name: { en: 'Apple Bot Server', ru: 'Сервер бота Apple' },
    description: { en: 'High-performance server for the Apple Bot.', ru: 'Высокопроизводительный сервер для бота Apple.' },
    price: 100,
    category: 'apple-bot',
    Icon: AppleBotIcon,
  },
  {
    id: 'crash-bot',
    name: { en: 'Crash Bot Server', ru: 'Сервер бота Crash' },
    description: { en: 'Reliable server for running the Crash game bot.', ru: 'Надежный сервер для запуска игрового бота Crash.' },
    price: 80,
    category: 'game-bot',
    Icon: CrashBotIcon,
  },
  {
    id: 'gold-bot',
    name: { en: 'Gold Bot Server', ru: 'Сервер бота Gold' },
    description: { en: 'Optimized server for the Gold farming bot.', ru: 'Оптимизированный сервер для бота по фарму золота.' },
    price: 90,
    category: 'game-bot',
    Icon: GoldBotIcon,
  },
  {
    id: 'chicken-mystake',
    name: { en: 'Chicken Mystake Bot Server', ru: 'Сервер бота Chicken Mystake' },
    description: { en: 'Dedicated server for the Chicken Mystake game.', ru: 'Выделенный сервер для игры Chicken Mystake.' },
    price: 75,
    category: 'game-bot',
    Icon: ChickenBotIcon,
  },
  {
    id: 'mines-1win',
    name: { en: 'Mines 1win Bot', ru: 'Бот Mines 1win' },
    description: { en: 'Specialized bot for the Mines game on 1win.', ru: 'Специализированный бот для игры Mines на 1win.' },
    price: 120,
    category: 'game-bot',
    Icon: MinesBotIcon,
  },
];

export const paymentMethods: PaymentMethod[] = [
    { name: 'USDT TRC', address: 'TLi9WnFGkLvGSckuksKghEJ9Vk6vTVgU5V' },
    { name: 'BTC BSC', address: '0xbf25deca6c5046759059ccf4a7233bb1d9ce6f9d' },
    { name: 'USDT ERC', address: '0xbf25deca6c5046759059ccf4a7233bb1d9ce6f9d' },
    { name: 'BNB BSC', address: '0xbf25deca6c5046759059ccf4a7233bb1d9ce6f9d' },
    { name: 'Solana BSC', address: '0xbf25deca6c5046759059ccf4a7233bb1d9ce6f9d' },
];
