'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import {
  Menu,
  X,
  ChevronDown,
  Send,
  Github,
  Youtube
  // Bell,
  // CheckCircle2,
  // Info,
  // AlertTriangle
} from 'lucide-react';
import { NotificationDropdown } from '@/components/notification-dropdown';
import { VipTag } from '@/components/vip-tag';
import { VipRegister } from '@/components/vip-register';
import { Button } from '@/components/ui/button';
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuTrigger,
//   DropdownMenuLabel,
//   DropdownMenuSeparator
// } from '@/components/ui/dropdown-menu';
import { ConnectButton } from '@/components/ui/connect-button';
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger
} from '@/components/ui/hover-card';
import { usePathname } from 'next/navigation';

const blockchainItems = [
  {
    name: 'Transactions',
    href: 'https://explorer-jerico-fa7n1ilucg.t.conduit.xyz/txs'
  },
  {
    name: 'User Operations',
    href: 'https://explorer-jerico-fa7n1ilucg.t.conduit.xyz/address/{{replace with user address}}'
  },
  {
    name: 'Blocks',
    href: 'https://explorer-jerico-fa7n1ilucg.t.conduit.xyz/blocks'
  },
  {
    name: 'Top Accounts',
    href: 'https://explorer-jerico-fa7n1ilucg.t.conduit.xyz/accounts'
  },
  {
    name: 'Withdrawals',
    href: 'https://explorer-jerico-fa7n1ilucg.t.conduit.xyz/withdrawals'
  },
  {
    name: 'Verified Contracts',
    href: 'https://explorer-jerico-fa7n1ilucg.t.conduit.xyz/verified-contracts'
  },
  {
    name: 'Tokens',
    href: 'https://explorer-jerico-fa7n1ilucg.t.conduit.xyz/tokens'
  },
  {
    name: 'Token Transfers',
    href: 'https://explorer-jerico-fa7n1ilucg.t.conduit.xyz/token-transfers'
  },
  {
    name: 'Gas Tracker',
    href: 'https://explorer-jerico-fa7n1ilucg.t.conduit.xyz/gas-tracker'
  },
  {
    name: 'Contract Verifier',
    href: 'https://explorer-jerico-fa7n1ilucg.t.conduit.xyz/contract-verification'
  },
  {
    name: 'REST API',
    href: 'https://explorer-jerico-fa7n1ilucg.t.conduit.xyz/api-docs'
  },
  {
    name: 'GraphQL',
    href: 'https://explorer-jerico-fa7n1ilucg.t.conduit.xyz/graphiql'
  },
  {
    name: 'Faucet',
    href: '#' // Placeholder
  },
  {
    name: 'Bridge',
    href: 'https://jerico-fa7n1ilucg-6849a7745fd12d2f.testnets.rollbridge.app/'
  },
  {
    name: 'SWAP',
    href: '#' // Placeholder for external DEX
  }
];

const docsItems = [
  { name: 'Whitepaper', href: '/whitepaper' },
  { name: 'Audit', href: '/audit' },
  { name: 'Litepaper (Soon)', href: '/coming-soon' },
  { name: 'Brand Assets', href: '/coming-soon' }
];

const navLinks = [
  { label: 'Presale', href: '/presale' },
  { label: 'Staking', href: '/staking' },
  { label: 'Referral', href: '/referral' }
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isBlockchainMenuOpen, setIsBlockchainMenuOpen] = useState(false); // mobile collapse
  const [isDocsMenuOpen, setIsDocsMenuOpen] = useState(false); // mobile collapse
  const pathname = usePathname();

  const isActive = (href: string) => {
    return pathname === href;
  };

  return (
    <>
      <VipRegister />
      {/* Fixed, full-width wrapper that centers the nav inside */}
      <div className="fixed inset-x-0 top-6 md:top-[30px] z-[100]">
        <nav className="mx-auto px-4 md:px-4 flex items-center w-full max-w-[93%] xl:max-w-[1300px] h-[48px] md:h-[68px] border border-[#58595CCC]/80 rounded-2xl text-white navbar-background bg-[#111319CC]/80 backdrop-blur-sm">
          <div className="flex justify-between items-center relative z-[100] w-full">
            <Link href="/" className="cursor-pointer">
              <Image
                src="/images/logo-official-community.svg"
                alt="logo"
                width={200}
                height={50}
                className="w-fit h-5 md:h-8 object-contain "
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden xl:flex items-center gap-10">
              <HoverCard openDelay={50} closeDelay={80}>
                <HoverCardTrigger className="flex items-center gap-1 cursor-default text-white/80 hover:text-blue-500 transition-colors text-[20px] font-spaceGrotesk leading-[100%]">
                  <span>Blockchain</span>
                  <ChevronDown className="w-4 h-4" />
                </HoverCardTrigger>
                <HoverCardContent className="mt-5 p-6 rounded-3xl w-[680px] bg-[#111319]/90 backdrop-blur border border-white/10">
                  <div className="flex gap-6">
                    <div className="grid grid-cols-2 gap-4 flex-1">
                      {blockchainItems.map(item => (
                        <a
                          key={item.name}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[15px] font-normal font-spaceGrotesk leading-[120%] tracking-[0.5px] text-white/80 hover:text-blue-400 transition-colors border-l border-white/20 pl-2"
                        >
                          {item.name}
                        </a>
                      ))}
                    </div>
                    <div className="flex-shrink-0 w-[200px] h-[240px] relative rounded-2xl overflow-hidden">
                      <Image
                        src="/images/blockchain.jpg"
                        alt="Blockchain"
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                </HoverCardContent>
              </HoverCard>
              <HoverCard openDelay={50} closeDelay={80}>
                <HoverCardTrigger className="flex items-center gap-1 cursor-default text-white/80 hover:text-blue-500 transition-colors text-[20px] font-spaceGrotesk leading-[100%]">
                  <span>Docs</span>
                  <ChevronDown className="w-4 h-4" />
                </HoverCardTrigger>
                <HoverCardContent className="mt-5 p-6 rounded-3xl w-[480px] bg-[#111319]/90 backdrop-blur border border-white/10">
                  <div className="flex gap-6">
                    <div className="grid grid-cols-1 gap-4 flex-1">
                      {docsItems.map(item => (
                        <Link
                          key={item.name}
                          href={item.href}
                          className="text-[15px] font-normal font-spaceGrotesk leading-[120%] tracking-[0.5px] text-white/80 hover:text-blue-400 transition-colors border-l border-white/20 pl-2"
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                    <div className="flex-shrink-0 w-[200px] h-[160px] relative rounded-2xl overflow-hidden">
                      <Image
                        src="/images/docs.jpg"
                        alt="Documentation"
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                </HoverCardContent>
              </HoverCard>
              {navLinks.map(link => (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`text-[20px] font-normal font-spaceGrotesk leading-normal tracking-[0.6px] transition-all duration-200 ease-in-out active:scale-95 ${
                    isActive(link.href)
                      ? 'text-blue-500'
                      : 'text-white/80 hover:text-blue-500'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex items-center gap-3 pl-4 border-l border-white/10">
                <a
                  href="https://x.com/metanews_com?s=09"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter"
                  className="p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <Image
                    src="/images/footer/x.png"
                    alt="twitter"
                    width={18}
                    height={18}
                    className="transition-all duration-200 ease-in-out active:scale-95 cursor-pointer w-4 h-4"
                  />
                </a>
                <a
                  href="https://t.me/MetaNewsCom"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Telegram"
                  className="p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <Send className="w-4 h-4" />
                </a>
                <a
                  href="https://www.youtube.com/@MetaNewsCOM"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Youtube"
                  className="p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <Youtube className="w-5 h-5" />
                </a>
                <a
                  href="https://www.instagram.com/metanewsblockchain?igsh=YXEyZHpvbGl4MWwy"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20px"
                    height="20px"
                    viewBox="0 0 24 24"
                  >
                    <path
                      fill="#B7B8BA"
                      d="M16 7a1 1 0 1 1 2 0a1 1 0 0 1-2 0"
                    />
                    <path
                      fill="#B7B8BA"
                      fillRule="evenodd"
                      d="M12 7.25a4.75 4.75 0 1 0 0 9.5a4.75 4.75 0 0 0 0-9.5M8.75 12a3.25 3.25 0 1 1 6.5 0a3.25 3.25 0 0 1-6.5 0"
                      clipRule="evenodd"
                    />
                    <path
                      fill="#B7B8BA"
                      fillRule="evenodd"
                      d="M17.258 2.833a47.7 47.7 0 0 0-10.516 0c-2.012.225-3.637 1.81-3.873 3.832a46 46 0 0 0 0 10.67c.236 2.022 1.86 3.607 3.873 3.832a47.8 47.8 0 0 0 10.516 0c2.012-.225 3.637-1.81 3.873-3.832a46 46 0 0 0 0-10.67c-.236-2.022-1.86-3.607-3.873-3.832m-10.35 1.49a46.2 46.2 0 0 1 10.184 0c1.33.15 2.395 1.199 2.55 2.517a44.4 44.4 0 0 1 0 10.32a2.89 2.89 0 0 1-2.55 2.516a46.2 46.2 0 0 1-10.184 0a2.89 2.89 0 0 1-2.55-2.516a44.4 44.4 0 0 1 0-10.32a2.89 2.89 0 0 1 2.55-2.516"
                      clipRule="evenodd"
                    />
                  </svg>
                </a>
                <a
                  href="https://github.com/MetaNews-Presale"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="hidden xl:flex items-center gap-3">
              <NotificationDropdown />
              <ConnectButton />
              <VipTag />
            </div>

            {/* Mobile Hamburger Button */}
            <Button
              variant="ghost"
              size="icon"
              className="xl:hidden text-white"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {!isMobileMenuOpen ? (
                <Menu className="size-6 md:size-8" />
              ) : (
                <X className="size-6 md:size-8" />
              )}
            </Button>
          </div>
        </nav>
      </div>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="xl:hidden fixed inset-0 w-full h-full bg-black/95 backdrop-blur-sm z-[150]">
          <div className="relative w-full h-full p-6 overflow-y-auto">
            {/* Mobile Menu Header */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <Image
                  src="/images/logo.png"
                  alt="logo"
                  width={34}
                  height={28}
                  className="w-[34px] h-7"
                />
                <h1 className="text-2xl font-bold font-spaceGrotesk">
                  Metanews
                </h1>
              </div>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-white hover:text-gray-300 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex flex-col gap-2 pt-2 text-white">
              {/* Blockchain collapsible */}
              <button
                onClick={() => setIsBlockchainMenuOpen(o => !o)}
                className="w-full text-left text-xl font-normal font-spaceGrotesk flex items-center justify-between pb-4 border-b border-white/10 hover:text-gray-300 transition-colors"
                aria-expanded={isBlockchainMenuOpen}
              >
                <span>Blockchain</span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${
                    isBlockchainMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isBlockchainMenuOpen && (
                <div className="pl-2 flex flex-col gap-3 -mt-2 pb-4 border-b border-white/10 animate-in slide-in-from-top">
                  {blockchainItems.map(item => (
                    <a
                      key={item.name}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-lg font-normal font-spaceGrotesk text-white/80 hover:text-gray-300 transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.name}
                    </a>
                  ))}
                </div>
              )}

              {/* Docs collapsible */}
              <button
                onClick={() => setIsDocsMenuOpen(o => !o)}
                className="w-full text-left text-xl font-normal font-spaceGrotesk flex items-center justify-between pb-4 border-b border-white/10 hover:text-gray-300 transition-colors"
                aria-expanded={isDocsMenuOpen}
              >
                <span>Docs</span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${
                    isDocsMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isDocsMenuOpen && (
                <div className="pl-2 flex flex-col gap-3 -mt-2 pb-4 border-b border-white/10 animate-in slide-in-from-top">
                  {docsItems.map(item => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="text-lg font-normal font-spaceGrotesk text-white/80 hover:text-gray-300 transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}

              {/* Standalone nav links */}
              <div className="mt-2 flex flex-col">
                {navLinks.map(link => (
                  <Link
                    href={link.href}
                    key={link.label}
                    className={`text-xl font-normal font-spaceGrotesk leading-[100%] tracking-[3%] hover:text-gray-300 transition-colors py-4 border-b border-white/10 ${
                      isActive(link.href) ? 'text-blue-500' : ''
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              {/* Social links */}
              <div className="flex gap-4 items-center py-6 border-b border-white/10">
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter"
                  className="p-3 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors"
                >
                  <Image
                    src="/images/footer/x.png"
                    alt="twitter"
                    width={20}
                    height={20}
                    className="transition-all duration-200 ease-in-out active:scale-95 cursor-pointer"
                  />
                </a>
                <a
                  href="https://t.me"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Telegram"
                  className="p-3 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors"
                >
                  <Send className="w-5 h-5" />
                </a>
                <a
                  href="https://www.youtube.com/@MetaNewsCOM"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Youtube"
                  className="p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <Youtube className="w-5 h-5" />
                </a>
                <a
                  href="https://www.instagram.com/metanewsblockchain?igsh=YXEyZHpvbGl4MWwy"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20px"
                    height="20px"
                    viewBox="0 0 24 24"
                  >
                    <path
                      fill="#B7B8BA"
                      d="M16 7a1 1 0 1 1 2 0a1 1 0 0 1-2 0"
                    />
                    <path
                      fill="#B7B8BA"
                      fillRule="evenodd"
                      d="M12 7.25a4.75 4.75 0 1 0 0 9.5a4.75 4.75 0 0 0 0-9.5M8.75 12a3.25 3.25 0 1 1 6.5 0a3.25 3.25 0 0 1-6.5 0"
                      clipRule="evenodd"
                    />
                    <path
                      fill="#B7B8BA"
                      fillRule="evenodd"
                      d="M17.258 2.833a47.7 47.7 0 0 0-10.516 0c-2.012.225-3.637 1.81-3.873 3.832a46 46 0 0 0 0 10.67c.236 2.022 1.86 3.607 3.873 3.832a47.8 47.8 0 0 0 10.516 0c2.012-.225 3.637-1.81 3.873-3.832a46 46 0 0 0 0-10.67c-.236-2.022-1.86-3.607-3.873-3.832m-10.35 1.49a46.2 46.2 0 0 1 10.184 0c1.33.15 2.395 1.199 2.55 2.517a44.4 44.4 0 0 1 0 10.32a2.89 2.89 0 0 1-2.55 2.516a46.2 46.2 0 0 1-10.184 0a2.89 2.89 0 0 1-2.55-2.516a44.4 44.4 0 0 1 0-10.32a2.89 2.89 0 0 1 2.55-2.516"
                      clipRule="evenodd"
                    />
                  </svg>
                </a>
                <a
                  href="https://github.com/MetaNews-Presale"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-3 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors"
                >
                  <Github className="w-5 h-5" />
                </a>
              </div>

              <div className="mt-6">
                <div className="flex items-center gap-4">
                  <NotificationDropdown mobile />
                  <ConnectButton />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// --- NotificationsBell Component ---
// interface NotificationsBellProps {
//   mobile?: boolean;
// }

// const mockNotifications = [
//   {
//     id: '1',
//     type: 'success' as const,
//     title: 'Purchase Confirmed',
//     message: 'You successfully bought 12,500 MET.',
//     time: '2m'
//   },
//   {
//     id: '2',
//     type: 'info' as const,
//     title: 'Staking Reward',
//     message: 'Daily rewards have been distributed.',
//     time: '1h'
//   },
//   {
//     id: '3',
//     type: 'warning' as const,
//     title: 'Bonus Inactive',
//     message: 'Activate referral to claim +5% bonus.',
//     time: '3h'
//   }
// ];

// function NotificationsBell({ mobile }: NotificationsBellProps) {
//   return (
//     <DropdownMenu>
//       <DropdownMenuTrigger asChild>
//         <button
//           aria-label="Notifications"
//           className={`relative rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors p-2 flex items-center justify-center ${
//             mobile ? 'w-12 h-12' : 'w-10 h-10'
//           }`}
//         >
//           <Bell className="w-5 h-5 text-white/80" />
//           <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-[10px] leading-none font-semibold rounded-full px-1.5 py-0.5 shadow">
//             {mockNotifications.length}
//           </span>
//         </button>
//       </DropdownMenuTrigger>
//       <DropdownMenuContent
//         align="end"
//         className="w-[380px] max-h-[460px] overflow-hidden p-0 bg-[#111319]/95 backdrop-blur border border-white/10 rounded-2xl shadow-xl z-[200]"
//       >
//         <DropdownMenuLabel className="px-4 py-3 text-sm font-semibold text-white/90 flex items-center justify-between">
//           <span>Notifications</span>
//           <button className="text-[11px] font-medium text-blue-400 hover:text-blue-300 transition-colors">
//             Mark all read
//           </button>
//         </DropdownMenuLabel>
//         <DropdownMenuSeparator className="bg-white/10" />
//         <ul className="max-h-[360px] overflow-y-auto custom-scrollbar">
//           {mockNotifications.map(n => (
//             <li
//               key={n.id}
//               className="group px-4 py-3 flex gap-3 border-b border-white/5 last:border-b-0 hover:bg-white/5 transition-colors"
//             >
//               <div className="mt-0.5">
//                 {n.type === 'success' && (
//                   <CheckCircle2 className="w-5 h-5 text-emerald-400" />
//                 )}
//                 {n.type === 'info' && (
//                   <Info className="w-5 h-5 text-blue-400" />
//                 )}
//                 {n.type === 'warning' && (
//                   <AlertTriangle className="w-5 h-5 text-amber-400" />
//                 )}
//               </div>
//               <div className="flex-1 min-w-0">
//                 <p className="text-[13px] font-semibold text-white/90 leading-tight truncate">
//                   {n.title}
//                 </p>
//                 <p className="text-[12px] text-white/60 leading-snug line-clamp-2">
//                   {n.message}
//                 </p>
//                 <span className="text-[11px] text-white/40 mt-1 inline-block">
//                   {n.time} ago
//                 </span>
//               </div>
//               <div className="opacity-0 group-hover:opacity-100 transition-opacity">
//                 <button className="text-white/40 hover:text-white/70 text-[11px]">
//                   Hide
//                 </button>
//               </div>
//             </li>
//           ))}
//           {mockNotifications.length === 0 && (
//             <li className="px-4 py-12 text-center text-white/40 text-sm">
//               No notifications
//             </li>
//           )}
//         </ul>
//         <div className="p-3 flex justify-center">
//           <button className="text-[12px] font-medium text-white/60 hover:text-white/90 transition-colors">
//             View all activity
//           </button>
//         </div>
//       </DropdownMenuContent>
//     </DropdownMenu>
//   );
// }
