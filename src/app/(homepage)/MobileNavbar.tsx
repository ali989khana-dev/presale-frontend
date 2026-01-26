'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { Menu, X, ChevronDown, Send,  Youtube } from 'lucide-react';
import { NotificationDropdown } from '@/components/notification-dropdown';
import { Button } from '@/components/ui/button';
import { ConnectButton } from '@/components/ui/connect-button';
// import { usePathname } from 'next/navigation';
import { blockchainItems, developersItems, toolsItems, ecosystemItems, resourcesItems, navLinks } from '@/components/nav/config';
import LanguageSelector from '@/components/LanguageSelector';

export default function MobileNavbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isBlockchainMenuOpen, setIsBlockchainMenuOpen] = useState(false);
  const [isDevelopersMenuOpen, setIsDevelopersMenuOpen] = useState(false);
  const [isToolsMenuOpen, setIsToolsMenuOpen] = useState(false);
  const [isEcosystemMenuOpen, setIsEcosystemMenuOpen] = useState(false);
  const [isResourcesMenuOpen, setIsResourcesMenuOpen] = useState(false);
  // const pathname = usePathname();

  // const isActive = (href: string) => pathname === href;

  // "Learn about presale" remove
  const filteredNavLinks = navLinks.filter(
    link => link.label.toLowerCase() !== 'learn about presale'
  );

  return (
    <div className="fixed inset-x-0 top-0 z-[100]">
      <nav className="relative mx-auto flex items-center justify-center text-white w-full max-w-[1200px] px-6 h-16 border border-white/10 rounded-b-[10px] bg-[linear-gradient(90deg,#1C1E32_0%,#0C0B19_100%)] mix-blend-normal shadow-[0_4px_16px_rgba(0,0,0,0.25),_inset_8px_8px_12px_rgba(32,26,55,0.12)] before:content-[''] before:absolute before:inset-0 before:rounded-b-[10px] before:pointer-events-none before:bg-[linear-gradient(180deg,rgba(255,255,255,0.06)_0%,rgba(255,255,255,0)_40%)]">
        <div className="flex justify-between items-center relative z-[100] w-full">
          <Link href="/" className="cursor-pointer flex items-center gap-2">
            <div className="flex items-center gap-2">
              <Image
                src="/images/logo.png"
                alt="logo"
                width={21.6}
                height={17.7}
                className="w-[21.6px] h-[17.7px] object-contain"
              />
              <span className="text-white font-spaceGrotesk text-[18px] font-medium tracking-[0.2px]">
                Metanews
              </span>
            </div>
          </Link>

          <Button
            variant="ghost"
            size="icon"
            className="text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {!isMobileMenuOpen ? (
              <Menu className="size-6 md:size-8 text-white" />
            ) : (
              <X className="size-6 md:size-8 text-white" />
            )}
          </Button>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 w-full h-full bg-black/95 backdrop-blur-sm z-[150]">
          <div className="relative w-full h-full p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-8">
              <Link href="/" className="flex items-center gap-4">
                <Image
                  src="/images/logo.png"
                  alt="logo"
                  width={21.6}
                  height={17.7}
                  className="w-[21.6px] h-[17.7px] object-contain"
                />
                <h1 className="text-2xl font-bold font-spaceGrotesk">
                  Metanews
                </h1>
              </Link>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-white hover:text-gray-300 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex flex-col gap-2 pt-2 text-white">
              {/* <Link
                href="/"
                className={`flex items-center gap-1.5 text-[16px] font-medium leading-[110%] font-spaceGrotesk tracking-[0.16px] capitalize transition-all duration-200 ease-in-out active:scale-95 pb-4 ${
                  isActive('/')
                    ? 'text-blue-500'
                    : 'text-white hover:text-blue-500'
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
                      : 'text-white group-hover:text-blue-500 hover:text-blue-500'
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
                </svg>{' '}
                <span className="text-xl font-normal font-spaceGrotesk">
                  Home
                </span>
              </Link> */}

              {/* Blockchain dropdown */}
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
                      // menu yahan close nahi kar rahe, taa keh "disappear too fast" na ho
                    >
                      {item.name}
                    </a>
                  ))}
                </div>
              )}

              {/* Developers dropdown */}
              <button
                onClick={() => setIsDevelopersMenuOpen(o => !o)}
                className="w-full text-left text-xl font-normal font-spaceGrotesk flex items-center justify-between pb-4 border-b border-white/10 hover:text-gray-300 transition-colors"
                aria-expanded={isDevelopersMenuOpen}
              >
                <span>Developers</span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${
                    isDevelopersMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isDevelopersMenuOpen && (
                <div className="pl-2 flex flex-col gap-3 -mt-2 pb-4 border-b border-white/10 animate-in slide-in-from-top">
                  {developersItems.map(item => (
                    item.href.startsWith('http') ? (
                      <a
                        key={item.name}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-lg font-normal font-spaceGrotesk text-white/80 hover:text-gray-300 transition-colors"
                      >
                        {item.name}
                      </a>
                    ) : (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="text-lg font-normal font-spaceGrotesk text-white/80 hover:text-gray-300 transition-colors"
                      >
                        {item.name}
                      </Link>
                    )
                  ))}
                </div>
              )}

              {/* Tools dropdown */}
              <button
                onClick={() => setIsToolsMenuOpen(o => !o)}
                className="w-full text-left text-xl font-normal font-spaceGrotesk flex items-center justify-between pb-4 border-b border-white/10 hover:text-gray-300 transition-colors"
                aria-expanded={isToolsMenuOpen}
              >
                <span>Tools</span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${
                    isToolsMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isToolsMenuOpen && (
                <div className="pl-2 flex flex-col gap-3 -mt-2 pb-4 border-b border-white/10 animate-in slide-in-from-top">
                  {toolsItems.map(item => (
                    item.href.startsWith('http') ? (
                      <a
                        key={item.name}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-lg font-normal font-spaceGrotesk text-white/80 hover:text-gray-300 transition-colors"
                      >
                        {item.name}
                      </a>
                    ) : (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="text-lg font-normal font-spaceGrotesk text-white/80 hover:text-gray-300 transition-colors"
                      >
                        {item.name}
                      </Link>
                    )
                  ))}
                </div>
              )}

              {/* Ecosystem dropdown */}
              <button
                onClick={() => setIsEcosystemMenuOpen(o => !o)}
                className="w-full text-left text-xl font-normal font-spaceGrotesk flex items-center justify-between pb-4 border-b border-white/10 hover:text-gray-300 transition-colors"
                aria-expanded={isEcosystemMenuOpen}
              >
                <span>Ecosystem</span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${
                    isEcosystemMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isEcosystemMenuOpen && (
                <div className="pl-2 flex flex-col gap-3 -mt-2 pb-4 border-b border-white/10 animate-in slide-in-from-top">
                  {ecosystemItems.map(item => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="text-lg font-normal font-spaceGrotesk text-white/80 hover:text-gray-300 transition-colors"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}

              {/* Resources dropdown */}
              <button
                onClick={() => setIsResourcesMenuOpen(o => !o)}
                className="w-full text-left text-xl font-normal font-spaceGrotesk flex items-center justify-between pb-4 border-b border-white/10 hover:text-gray-300 transition-colors"
                aria-expanded={isResourcesMenuOpen}
              >
                <span>Resources</span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${
                    isResourcesMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isResourcesMenuOpen && (
                <div className="pl-2 flex flex-col gap-3 -mt-2 pb-4 border-b border-white/10 animate-in slide-in-from-top">
                  {resourcesItems.map(item => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="text-lg font-normal font-spaceGrotesk text-white/80 hover:text-gray-300 transition-colors"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}

              {/* Baqi links (Presale, Staking, Referral, etc.) */}
              {/* <div className="mt-2 flex flex-col">
                {filteredNavLinks.map(link => (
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
              </div> */}

              {/* Social icons – notification se pehle (screenshot jaisa) */}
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
                  className="p-3 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors"
                >
                  <Youtube className="w-5 h-5" />
                </a>
                <a
                  href="https://www.instagram.com/metanewsblockchain?igsh=YXEyZHpvbGl4MWwy"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="p-3 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors"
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
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-3 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors"
                >
                  <Github className="w-5 h-5" />
                </a> */}
              </div>

              {/* Notification + Connect button */}
              <div className="mt-6">
                <div className="flex items-center gap-4">
                  <NotificationDropdown mobile />
                  <LanguageSelector />
                  <ConnectButton />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
