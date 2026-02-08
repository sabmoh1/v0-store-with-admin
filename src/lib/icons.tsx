import React from 'react';

const commonProps = {
  width: '48',
  height: '48',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: '1.5',
  strokeLinecap: 'round' as 'round',
  strokeLinejoin: 'round' as 'round',
  className: 'h-12 w-12 text-primary icon-glow mb-4',
};

export const AppleBotIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...commonProps} {...props}>
    <path d="M12 20.9a9.6 9.6 0 0 0 7.7-4.1 9.6 9.6 0 0 0-3.6-8.5 9.6 9.6 0 0 0-8.5-3.6 9.6 9.6 0 0 0-4.1 7.7 9.6 9.6 0 0 0 8.5 8.5z" />
    <path d="M12 20.9C12 18 14 16 14 16s-2-2-2-4.9" />
    <path d="M14 6.1A3.4 3.4 0 0 1 16.1 4a3.4 3.4 0 0 1 1.8 1.9" />
  </svg>
);

export const CrashBotIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...commonProps} {...props}>
    <path d="M3 3v18h18" />
    <path d="m19 9-5 5-4-4-3 3" />
  </svg>
);

export const GoldBotIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...commonProps} {...props}>
    <rect x="2" y="14" width="20" height="8" rx="2" />
    <rect x="4" y="10" width="16" height="4" rx="1" />
    <rect x="6" y="6" width="12" height="4" rx="1" />
  </svg>
);

export const ChickenBotIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...commonProps} {...props}>
    <path d="M12 4c-2.3 0-4.6.8-6.4 2.4A7.4 7.4 0 0 0 4 12c0 2.3.9 4.6 2.4 6.4C8.4 20.4 10.7 21 13 21c3.9 0 7-3.1 7-7 0-2.3-.9-4.6-2.4-6.4C16.1 4.9 14.1 4 12 4z" />
    <path d="M18 10c0-1.1-.9-2-2-2s-2 .9-2 2 .9 2 2 2 2-.9 2-2z" />
    <path d="M11.5 13.5c-1 0-2 .5-2 1.5s1 1.5 2 1.5" />
  </svg>
);

export const MinesBotIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...commonProps} {...props}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 2v4" />
    <path d="m4.93 4.93 2.83 2.83" />
    <path d="M2 12h4" />
    <path d="m4.93 19.07 2.83-2.83" />
    <path d="M12 22v-4" />
    <path d="m19.07 19.07-2.83-2.83" />
    <path d="M22 12h-4" />
    <path d="m19.07 4.93-2.83 2.83" />
    <path d="M12 12a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" transform="rotate(-45 12 12)" />
  </svg>
);

export const ControlPanelIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...commonProps} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
      <line x1="9" y1="3" x2="9" y2="21" />
      <line x1="3" y1="9" x2="21" y2="9" />
      <line x1="3" y1="15" x2="9" y2="15" />
      <line x1="15" y1="9" x2="15" y2="21" />
    </svg>
);
