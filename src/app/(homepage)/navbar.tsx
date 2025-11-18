'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useRef } from 'react';
import axios from 'axios';
import { useWalletClient } from 'wagmi';
import { ChevronDown, Send, Github, Youtube } from 'lucide-react';
import { NotificationDropdown } from '@/components/notification-dropdown';
import { VipTag } from '@/components/vip-tag';
import { VipRegister } from '@/components/vip-register';
import { ConnectButton } from '@/components/ui/connect-button';
import { usePathname } from 'next/navigation';
import { blockchainItems, docsItems, navLinks } from '@/components/nav/config';
import MobileNavbar from './MobileNavbar';

export default function Navbar() {
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState<'blockchain' | 'docs' | null>(
    null
  );
  const [isIncrementing, setIsIncrementing] = useState(false);
  const { data: walletClient } = useWalletClient();
  const walletAddress = walletClient?.account?.address;

  // dropdown band karne ke liye delay timer
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const isActive = (href: string) => pathname === href;

  // "Learn about presale" ko desktop navLinks se bhi hata do
  const filteredNavLinks = navLinks.filter(
    link => link.label.toLowerCase() !== 'learn about presale'
  );

  const openMenu = (menu: 'blockchain' | 'docs') => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setOpenDropdown(menu);
  };

  const scheduleClose = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
    }
    // yahan hover forgiveness zyada rakhi hai (600ms),
    // taake slow movement pe bhi dropdown band na ho
    closeTimeoutRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 600);
  };

  const handleDesktopClick = async () => {
    if (isIncrementing || !walletAddress) return;
    try {
      setIsIncrementing(true);
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/daily-poll/participants/increment`,
        { walletAddress },
        { headers: { 'Content-Type': 'application/json' } }
      );
    } catch (error: any) {
      const message =
        error?.response?.data?.message || 'Failed to record participation.';
      console.error(message);
    } finally {
      setIsIncrementing(false);
    }
  };

  return (
    <>
      <VipRegister />
      {/* Mobile */}
      <div className="xl:hidden">
        <MobileNavbar />
      </div>

      {/* Desktop */}
      <div className="hidden xl:block" onClick={handleDesktopClick}>
        {/* Fixed desktop navbar */}
        <div className="fixed inset-x-0 top-0 z-[100]">
          <nav className="flex items-center w-full h-[90px] text-white bg-[#0C0B19]">
            <div className="flex justify-between items-center relative z-[100] w-full max-w-[1308px] mx-auto">
              {/* Logo */}
              <Link href="/" className="cursor-pointer">
                <Image
                  src="/images/logo-official-community.svg"
                  alt="logo"
                  width={200}
                  height={50}
                  className="w-fit h-8 object-contain"
                />
              </Link>

              {/* Desktop Navigation (center) */}
              <div className="flex items-center gap-6">
                {/* Home sab se pehle */}
                <Link
                  href="/"
                  className={`text-[16px] font-medium leading-[110%] font-spaceGrotesk tracking-[0.16px] capitalize transition-all duration-200 ease-in-out active:scale-95 ${
                    isActive('/')
                      ? 'text-blue-500'
                      : 'text-white/60 hover:text-blue-500'
                  }`}
                >
                  Home
                </Link>

                {/* Blockchain dropdown */}
                <div
                  className="relative"
                  onMouseEnter={() => openMenu('blockchain')}
                  onMouseLeave={scheduleClose}
                >
                  <button
                    type="button"
                    className="flex items-center gap-1 tracking-[0.16px] cursor-pointer text-white/60 hover:text-blue-500 transition-colors text-[16px] font-medium font-spaceGrotesk leading-[110%]"
                  >
                    <span>Blockchain</span>
                    <ChevronDown className="w-4 h-4" />
                  </button>

                  {openDropdown === 'blockchain' && (
  <>
    {/* Invisible hover bridge between button and dropdown */}
    <div
      className="absolute left-1/2 top-full -translate-x-1/2 h-6 w-[200px]"
      onMouseEnter={() => openMenu('blockchain')}
      onMouseLeave={scheduleClose}
    />

    {/* Actual dropdown */}
<div
  className="absolute left-1/2 top-full mt-8 -translate-x-1/2 p-6 rounded-3xl w-[680px] bg-[#111319]/90 backdrop-blur border border-white/10 shadow-xl"
  onMouseEnter={() => openMenu('blockchain')}
  onMouseLeave={scheduleClose}
>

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
        <div className="shrink-0 w-[200px] h-[240px] relative rounded-2xl overflow-hidden">
          <Image
            src="/images/blockchain.jpg"
            alt="Blockchain"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </div>
  </>
)}

                </div>

                {/* Docs dropdown */}
<div
  className="relative"
  onMouseEnter={() => openMenu('docs')}
  onMouseLeave={scheduleClose}
>
  <button
    type="button"
    className="flex items-center gap-1 tracking-[0.16px] cursor-pointer text-white/60 hover:text-blue-500 transition-colors text-[16px] font-medium font-spaceGrotesk leading-[110%]"
  >
    <span>Docs</span>
    <ChevronDown className="w-4 h-4" />
  </button>

  {openDropdown === 'docs' && (
    <>
      {/* ---------- INVISIBLE HOVER BRIDGE ---------- */}
      <div
        className="absolute left-1/2 top-full -translate-x-1/2 h-6 w-[180px]"
        onMouseEnter={() => openMenu('docs')}
        onMouseLeave={scheduleClose}
      />

      {/* -------------- ACTUAL DROPDOWN -------------- */}
<div
  className="absolute left-1/2 top-full mt-8 -translate-x-1/2 p-6 rounded-3xl w-[480px] bg-[#111319]/90 backdrop-blur border border-white/10 shadow-xl"
  onMouseEnter={() => openMenu('docs')}
  onMouseLeave={scheduleClose}
>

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

          <div className="shrink-0 w-[200px] h-[160px] relative rounded-2xl overflow-hidden">
            <Image
              src="/images/docs.jpg"
              alt="Documentation"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </>
  )}
</div>


                {/* Presale / Staking / Referral ... (without Learn about presale) */}
                {filteredNavLinks.map(link => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={`text-[16px] font-medium leading-[110%] font-spaceGrotesk tracking-[0.16px] capitalize transition-all duration-200 ease-in-out active:scale-95 ${
                      isActive(link.href)
                        ? 'text-blue-500'
                        : 'text-white/60 hover:text-blue-500'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              {/* Right side: socials → notification → connect → VIP */}
              <div className="flex items-center gap-4">
                {/* Social icons (notification se pehle) */}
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

                {/* Notification + Connect + VIP tag */}
                <NotificationDropdown />
                <div className="connect-override">
                  <ConnectButton />
                </div>

                <VipTag />
              </div>
            </div>
          </nav>
        </div>
      </div>

      <style jsx global>{`
        .connect-override button {
          background: #ff9500 !important;
          color: white !important;
          border: none !important;
        }
        .connect-override button:hover {
          background: #e68400 !important;
        }
      `}</style>
    </>
  );
}
