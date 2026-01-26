'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useRef } from 'react';
import axios from 'axios';
import { useWalletClient } from 'wagmi';
import { ChevronDown, Send,  Youtube } from 'lucide-react';
import { NotificationDropdown } from '@/components/notification-dropdown';
import { VipTag } from '@/components/vip-tag';
import { VipRegister } from '@/components/vip-register';
import { ConnectButton } from '@/components/ui/connect-button';
import LanguageSelector from '@/components/LanguageSelector';
// import { usePathname } from 'next/navigation';
import { blockchainItems, developersItems, toolsItems, ecosystemItems, resourcesItems } from '@/components/nav/config';
import MobileNavbar from './MobileNavbar';

export default function Navbar() {
  // const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState<
    'blockchain' | 'developers' | 'tools' | 'ecosystem' | 'resources' | null
  >(null);
  const [isIncrementing, setIsIncrementing] = useState(false);
  const { data: walletClient } = useWalletClient();
  const walletAddress = walletClient?.account?.address;

  // dropdown band karne ke liye delay timer
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // const isActive = (href: string) => pathname === href;

  // "Learn about presale" ko desktop navLinks se bhi hata do
  // const filteredNavLinks = navLinks.filter(
  //   link => link.label.toLowerCase() !== 'learn about presale'
  // );

  const openMenu = (menu: 'blockchain' | 'developers' | 'tools' | 'ecosystem' | 'resources') => {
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
              <div className="flex items-center gap-8">
                <Link href="/" className="cursor-pointer">
                  <Image
                    src="/images/logo-official-community.svg"
                    alt="logo"
                    width={160}
                    height={32}
                    className="w-fit h-[32px] object-contain"
                  />
                </Link>

                <div className="flex items-center gap-6">
                  {/* <Link
                    href="/"
                    className={`flex items-center gap-1.5 text-[16px] font-medium leading-[110%] font-spaceGrotesk tracking-[0.16px] capitalize transition-all duration-200 ease-in-out active:scale-95 ${
                      isActive('/')
                        ? 'text-blue-500'
                        : 'text-white/60 hover:text-blue-500'
                    }`}
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className={`w-4 h-4 object-contain transition-colors ${
                        isActive('/')
                          ? 'text-blue-500'
                          : 'text-white/60 group-hover:text-blue-500 hover:text-blue-500'
                      }`}
                    >
                      <path
                        d="M7.08848 4.76243L6.08847 5.54298C4.57181 6.72681 3.81348 7.31873 3.40674 8.15333C3 8.98792 3 9.95205 3 11.8803V13.9715C3 17.7562 3 19.6485 4.17157 20.8243C5.34315 22 7.22876 22 11 22H13C16.7712 22 18.6569 22 19.8284 20.8243C21 19.6485 21 17.7562 21 13.9715V11.8803C21 9.95205 21 8.98792 20.5933 8.15333C20.1865 7.31873 19.4282 6.72681 17.9115 5.54298L16.9115 4.76243C14.5521 2.92081 13.3724 2 12 2C10.6276 2 9.44787 2.92081 7.08848 4.76243Z"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinejoin="round"
                        className="transition-colors"
                      />
                      <path
                        d="M15 16.5H17V18.5M15 16.5V18.5H17M15 16.5L17 18.5"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinejoin="round"
                        className="transition-colors"
                      />
                    </svg>
                  </Link> */}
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

                  {/* Developers dropdown */}
                  <div
                    className="relative"
                    onMouseEnter={() => openMenu('developers')}
                    onMouseLeave={scheduleClose}
                  >
                    <button
                      type="button"
                      className="flex items-center gap-1 tracking-[0.16px] cursor-pointer text-white/60 hover:text-blue-500 transition-colors text-[16px] font-medium font-spaceGrotesk leading-[110%]"
                    >
                      <span>Developers</span>
                      <ChevronDown className="w-4 h-4" />
                    </button>

                    {openDropdown === 'developers' && (
                      <>
                        <div
                          className="absolute left-1/2 top-full -translate-x-1/2 h-6 w-[180px]"
                          onMouseEnter={() => openMenu('developers')}
                          onMouseLeave={scheduleClose}
                        />
                        <div
                          className="absolute left-1/2 top-full mt-8 -translate-x-1/2 p-6 rounded-3xl w-[480px] bg-[#111319]/90 backdrop-blur border border-white/10 shadow-xl"
                          onMouseEnter={() => openMenu('developers')}
                          onMouseLeave={scheduleClose}
                        >
                          <div className="flex gap-6">
                            <div className="grid grid-cols-1 gap-4 flex-1">
                              {developersItems.map(item => (
                                item.href.startsWith('http') ? (
                                  <a
                                    key={item.name}
                                    href={item.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[15px] font-normal font-spaceGrotesk leading-[120%] tracking-[0.5px] text-white/80 hover:text-blue-400 transition-colors border-l border-white/20 pl-2"
                                  >
                                    {item.name}
                                  </a>
                                ) : (
                                  <Link
                                    key={item.name}
                                    href={item.href}
                                    className="text-[15px] font-normal font-spaceGrotesk leading-[120%] tracking-[0.5px] text-white/80 hover:text-blue-400 transition-colors border-l border-white/20 pl-2"
                                  >
                                    {item.name}
                                  </Link>
                                )
                              ))}
                            </div>
                            <div className="shrink-0 w-[200px] h-[160px] relative rounded-2xl overflow-hidden">
                              <Image
                                src="/images/docs.jpg"
                                alt="Developers"
                                fill
                                className="object-cover"
                              />
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Tools dropdown */}
                  <div
                    className="relative"
                    onMouseEnter={() => openMenu('tools')}
                    onMouseLeave={scheduleClose}
                  >
                    <button
                      type="button"
                      className="flex items-center gap-1 tracking-[0.16px] cursor-pointer text-white/60 hover:text-blue-500 transition-colors text-[16px] font-medium font-spaceGrotesk leading-[110%]"
                    >
                      <span>Tools</span>
                      <ChevronDown className="w-4 h-4" />
                    </button>

                    {openDropdown === 'tools' && (
                      <>
                        <div
                          className="absolute left-1/2 top-full -translate-x-1/2 h-6 w-[180px]"
                          onMouseEnter={() => openMenu('tools')}
                          onMouseLeave={scheduleClose}
                        />
                        <div
                          className="absolute left-1/2 top-full mt-8 -translate-x-1/2 p-6 rounded-3xl w-[480px] bg-[#111319]/90 backdrop-blur border border-white/10 shadow-xl"
                          onMouseEnter={() => openMenu('tools')}
                          onMouseLeave={scheduleClose}
                        >
                          <div className="flex gap-6">
                            <div className="grid grid-cols-1 gap-4 flex-1">
                              {toolsItems.map(item => (
                                item.href.startsWith('http') ? (
                                  <a
                                    key={item.name}
                                    href={item.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[15px] font-normal font-spaceGrotesk leading-[120%] tracking-[0.5px] text-white/80 hover:text-blue-400 transition-colors border-l border-white/20 pl-2"
                                  >
                                    {item.name}
                                  </a>
                                ) : (
                                  <Link
                                    key={item.name}
                                    href={item.href}
                                    className="text-[15px] font-normal font-spaceGrotesk leading-[120%] tracking-[0.5px] text-white/80 hover:text-blue-400 transition-colors border-l border-white/20 pl-2"
                                  >
                                    {item.name}
                                  </Link>
                                )
                              ))}
                            </div>
                            <div className="shrink-0 w-[200px] h-[160px] relative rounded-2xl overflow-hidden">
                              <Image
                                src="/images/docs.jpg"
                                alt="Tools"
                                fill
                                className="object-cover"
                              />
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Ecosystem dropdown */}
                  <div
                    className="relative"
                    onMouseEnter={() => openMenu('ecosystem')}
                    onMouseLeave={scheduleClose}
                  >
                    <button
                      type="button"
                      className="flex items-center gap-1 tracking-[0.16px] cursor-pointer text-white/60 hover:text-blue-500 transition-colors text-[16px] font-medium font-spaceGrotesk leading-[110%]"
                    >
                      <span>Ecosystem</span>
                      <ChevronDown className="w-4 h-4" />
                    </button>

                    {openDropdown === 'ecosystem' && (
                      <>
                        <div
                          className="absolute left-1/2 top-full -translate-x-1/2 h-6 w-[180px]"
                          onMouseEnter={() => openMenu('ecosystem')}
                          onMouseLeave={scheduleClose}
                        />
                        <div
                          className="absolute left-1/2 top-full mt-8 -translate-x-1/2 p-6 rounded-3xl w-[480px] bg-[#111319]/90 backdrop-blur border border-white/10 shadow-xl"
                          onMouseEnter={() => openMenu('ecosystem')}
                          onMouseLeave={scheduleClose}
                        >
                          <div className="flex gap-6">
                            <div className="grid grid-cols-1 gap-4 flex-1">
                              {ecosystemItems.map(item => (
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
                                alt="Ecosystem"
                                fill
                                className="object-cover"
                              />
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Resources dropdown */}
                  <div
                    className="relative"
                    onMouseEnter={() => openMenu('resources')}
                    onMouseLeave={scheduleClose}
                  >
                    <button
                      type="button"
                      className="flex items-center gap-1 tracking-[0.16px] cursor-pointer text-white/60 hover:text-blue-500 transition-colors text-[16px] font-medium font-spaceGrotesk leading-[110%]"
                    >
                      <span>Resources</span>
                      <ChevronDown className="w-4 h-4" />
                    </button>

                    {openDropdown === 'resources' && (
                      <>
                        <div
                          className="absolute left-1/2 top-full -translate-x-1/2 h-6 w-[180px]"
                          onMouseEnter={() => openMenu('resources')}
                          onMouseLeave={scheduleClose}
                        />
                        <div
                          className="absolute left-1/2 top-full mt-8 -translate-x-1/2 p-6 rounded-3xl w-[480px] bg-[#111319]/90 backdrop-blur border border-white/10 shadow-xl"
                          onMouseEnter={() => openMenu('resources')}
                          onMouseLeave={scheduleClose}
                        >
                          <div className="flex gap-6">
                            <div className="grid grid-cols-1 gap-4 flex-1">
                              {resourcesItems.map(item => (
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
                                alt="Resources"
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
                  {/* {filteredNavLinks.map(link => (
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
                  ))} */}
                </div>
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
                  {/* <a
                    href="https://github.com/MetaNews-Presale"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                  </a> */}
                </div>

                {/* Notification + Language Selector + Connect + VIP tag */}
                <NotificationDropdown />
                <LanguageSelector />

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
