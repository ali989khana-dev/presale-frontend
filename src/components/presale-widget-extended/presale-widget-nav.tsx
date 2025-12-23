'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useConnectModal } from '@rainbow-me/rainbowkit';
import { trackWalletConnection } from '@/lib/analytics';
import {
  Home,
  ShoppingCart,
  Coins,
  Calculator,
  Users2,
  Trophy,
  Percent,
  ReceiptText
} from 'lucide-react';

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  onClick?: () => void;
}

export default function PresaleWidgetNav() {
  const pathname = usePathname();
  const { openConnectModal } = useConnectModal();

  const handleBuyNow = () => {
    trackWalletConnection('rainbow_kit');
    openConnectModal?.();
  };

  const items: NavItem[] = [
    { label: 'Home', href: '/presale', icon: <Home className="w-4 h-4" /> },
    {
      label: 'Buy Now',
      href: '#',
      icon: <ShoppingCart className="w-4 h-4" />,
      onClick: handleBuyNow
    },
    { label: 'Staking', href: '/staking', icon: <Coins className="w-4 h-4" /> },
    {
      label: 'ROI Calculator',
      href: '/presale#roi-calculator',
      icon: <Calculator className="w-4 h-4" />
    },
    {
      label: 'Referral',
      href: '/referral',
      icon: <Users2 className="w-4 h-4" />
    },
    {
      label: 'Leaderboard',
      href: '/referral#leaderboard',
      icon: <Trophy className="w-4 h-4" />
    },
    {
      label: '+5% Bonus',
      href: '/presale#bonus',
      icon: <Percent className="w-4 h-4" />
    },
    {
      label: 'Transactions',
      href: 'https://explorer-jerico-fa7n1ilucg.t.conduit.xyz/txs',
      icon: <ReceiptText className="w-4 h-4" />
    }
  ];

  return (
    <aside className="flex-shrink-0 w-full h-[720px] rounded-[12px] p-2.5 bg-white/10 backdrop-blur-md flex flex-col gap-2">
      <nav className="flex flex-col gap-1">
        {items.map(item => {
          const active =
            item.href !== '#' &&
            (pathname === item.href || pathname.startsWith(item.href + '/'));
          return (
            <Link
              key={item.label}
              href={item.href === '#' ? '/presale' : item.href}
              onClick={e => {
                if (item.onClick) {
                  e.preventDefault();
                  item.onClick();
                }
              }}
              className={`group relative flex items-center gap-3 px-3 py-2.5 rounded-[8px] text-[14px] font-medium font-spaceGrotesk transition-colors outline-none focus:ring-2 focus:ring-offset-0 focus:ring-[#1185FE] ${
                active
                  ? 'text-white bg-white/5'
                  : 'text-white/65 hover:text-white hover:bg-white/5'
              }`}
            >
              <span
                className={`flex items-center justify-center w-7 h-7 rounded-[6px] border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.02] shadow-inner ${
                  active ? 'text-[#F0C610]' : 'text-white/70'
                }`}
              >
                {item.icon}
              </span>
              <span className="truncate">{item.label}</span>
              {active && (
                <span className="absolute inset-0 rounded-[14px] pointer-events-none" />
              )}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}