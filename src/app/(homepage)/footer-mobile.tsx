import Link from 'next/link';
import Image from 'next/image';
import { Github, Send, Youtube } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '@/components/ui/accordion';

export default function FooterMobile() {
  return (
    <footer className="w-full mt-[20px] bg-[#010205] pb-[25px] md:pt-20 md:mt-25 lg:pt-0">
      <div className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-8 xl:px-[142px] ">
        {/* Heading (responsive, prevents overflow on tablets/phones) */}
        <div className="w-full flex justify-center px-2 md:px-6 xl:px-0 overflow-hidden md:overflow-visible lg:overflow-visible md:pb-4 lg:pb-8">
          {/* Heading */}
          <div className="w-full flex justify-center px-2 md:px-6 xl:px-0 md:pb-4 lg:pb-8">
            <h1
              className="
      text-white font-bold text-center md:text-left tracking-[-0.3%]
      /* phones */
      text-[clamp(24px,5.2vw,36px)] leading-[1.15]
      /* tablets */
      md:text-[clamp(30px,3.6vw,44px)] md:leading-[1.12] md:whitespace-nowrap
      /* small laptop / iPad Pro */
      lg:text-[56px] lg:leading-[1.08] lg:whitespace-nowrap
      /* desktop */
      xl:text-[74px] md:mt-5 xl:leading-[1.05] xl:whitespace-nowrap
      max-w-[95vw] md:max-w-[92vw] lg:max-w-[92vw] xl:max-w-[1130px]
      text-balance
    "
            >
              Legal &amp; Compliance Information
            </h1>
          </div>
        </div>
        {/* Content Container */}
        <div className="mx-auto w-full max-w-[1263px] md:max-w-[900px] lg:max-w-[1159px] xl:mx-0 xl:max-w-none mt-7 md:mt-0 lg:mt-0 md:pl-4 md:pr-4">
          {/* Legal Sections */}
          <Accordion
            type="single"
            collapsible
            className="w-full"
            defaultValue="item-1"
          >
            <AccordionItem
              value="item-1"
              className="border-white border-b-[0.5px]"
            >
              <AccordionTrigger className="ml-4 md:ml-4 lg:ml-4 text-[16px] md:text-[18px] lg:text-[32px] md:font-medium lg:leading-[132%] md:items-center [&>svg]:md:translate-y-1 [&>svg]:md:translate-x-0">
                Risk Warning
              </AccordionTrigger>
              <AccordionContent className="ml-4 md:ml-4 lg:ml-4 flex flex-col gap-4 md:gap-5 lg:gap-6 text-balance">
                <p className="text-[14px] md:text-[16px] lg:text-[18px]">
                  Cryptocurrency trading and token purchases involve substantial
                  risk and may result in complete loss of capital. Digital
                  assets are highly volatile and may not be suitable for all
                  investors. These risks apply to the purchase and holding of
                  Metanews tokens during our token sale events.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="item-2"
              className="border-white border-b-[0.5px]"
            >
              <AccordionTrigger className="ml-4 md:ml-4 lg:ml-4 text-[16px] md:text-[18px] lg:text-[32px] md:font-medium lg:leading-[132%] md:items-center [&>svg]:md:translate-y-1 [&>svg]:md:translate-x-0">
                Legal Disclaimer
              </AccordionTrigger>
              <AccordionContent className="ml-4 md:ml-4 lg:ml-4 flex flex-col gap-4 md:gap-5 lg:gap-6 text-balance">
                <p className="text-[14px] md:text-[16px] lg:text-[18px]">
                  Metanews tokens have no intrinsic value, are not backed by
                  physical assets, and do not provide ownership rights,
                  dividends, profit-sharing, voting power, governance rights, or
                  redemption claims against the Company. They are not
                  securities, financial instruments, or legal tender in any
                  jurisdiction. Metanews tokens are utility tokens designed for
                  future use within our planned AI-powered news verification
                  platform ecosystem, currently under development. Metanews
                  provides no investment advice and assumes no liability for
                  financial losses. Always conduct thorough research before
                  making any decisions.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="item-3"
              className="border-white border-b-[0.5px]"
            >
              <AccordionTrigger className="ml-4 md:ml-4 lg:ml-4 text-[16px] md:text-[18px] lg:text-[32px] md:font-medium lg:leading-[132%] md:items-center [&>svg]:md:translate-y-1 [&>svg]:md:translate-x-0">
                Token Sale Disclaimer
              </AccordionTrigger>
              <AccordionContent className=" ml-4 md:ml-4 lg:ml-4 flex flex-col gap-4 md:gap-5 lg:gap-6 text-balance">
                <p className="text-[14px] md:text-[16px] lg:text-[18px]">
                  References to pricing phases or sale structures are part of
                  our access-based distribution model and do not constitute
                  investment advice, profit expectations, or financial
                  guarantees. Metanews tokens are not marketed or offered as
                  investment products.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="item-4"
              className="border-white border-b-[0.5px]"
            >
              <AccordionTrigger className=" ml-4 md:ml-4 lg:ml-4 text-[16px] md:text-[18px] lg:text-[32px] md:font-medium lg:leading-[132%] tracking-[0%] text-white font-spaceGrotesk md:items-center [&>svg]:md:translate-y-1 [&>svg]:md:translate-x-0">
                Jurisdiction Notice
              </AccordionTrigger>
              <AccordionContent className="ml-4 md:ml-4 lg:ml-4 flex flex-col gap-4 md:gap-5 lg:gap-6 text-balance">
                <p className="text-[14px] md:text-[16px] lg:text-[18px]">
                  Participation in Metanews token sales and platform access are
                  prohibited for residents, nationals, or entities in the United
                  Arab Emirates, United States, Iran, Cuba, Crimea, sanctioned
                  territories, or jurisdictions where such activities violate
                  local laws. VPN usage to circumvent these restrictions is
                  strictly prohibited. Metanews tokens are not intended for
                  distribution in jurisdictions where such activity contravenes
                  local regulations.
                </p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          {/* Mobile Footer (unchanged) */}
          <div className="md:hidden">
            {/* Branding */}
            <div className="ml-2 md:ml-2 lg:ml-2 flex flex-col gap-3 mt-[34px]">
              <div className="flex items-center gap-1">
                <Image
                  src="/images/logo-small.svg"
                  alt="logo"
                  width={47}
                  height={47}
                  className="size-12 object-contain"
                />
                <Image
                  src="/images/metanews-logo-text.svg"
                  alt="logo"
                  width={140}
                  height={24}
                  className="w-auto h-6 object-contain"
                />
              </div>
              <h2 className="ml-2  font-spaceGrotesk text-[16px] font-medium leading-[142%] tracking-[0%] text-white">
                Be part of the future of verified AI
              </h2>
            </div>

            {/* Quick Links */}
            <ul className="ml-2 flex flex-col gap-5 mt-[34px]">
              <h5 className="font-spaceGrotesk text-[16px] font-bold leading-[100%] tracking-[0%] text-white">
                Quick Links
              </h5>
              {[
                // { label: 'Presale', href: '/presale' },
                // { label: 'Staking', href: '/staking' },
                // { label: 'Referral', href: '/referral' },
                { label: 'Whitepaper', href: '/whitepaper' },
                { label: 'Audit', href: '/audit' }
              ].map(link => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[14px] font-spaceGrotesk font-normal leading-[100%] text-white tracking-[0%] transition-all duration-200 ease-in-out active:scale-95 cursor-pointer hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Docs */}
            <ul className="ml-2 flex flex-col gap-5 mt-[26px]">
              <h5 className="font-spaceGrotesk text-[16px] font-bold leading-[100%] tracking-[0%] text-white">
                Docs
              </h5>
              <li>
                <Link
                  href="/terms-of-service"
                  className="text-[14px] font-spaceGrotesk text-white hover:underline"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/public-token-sale-offer"
                  className="text-[14px] font-spaceGrotesk text-white hover:underline"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/public-token-sale-offer"
                  className="text-[14px] font-spaceGrotesk text-white hover:underline"
                >
                  Risk Disclosure
                </Link>
              </li>
              <li>
                <Link
                  href="/public-token-sale-offer"
                  className="text-[14px] font-spaceGrotesk text-white hover:underline"
                >
                  Anti-Money Laundering
                </Link>
              </li>
            </ul>

            {/* Socials */}
            <div className="ml-2 mt-6 mb-12 flex flex-col gap-[25px]">
              <h5 className="font-spaceGrotesk text-[16px] font-bold leading-[100%] tracking-[0%] text-white">
                Join Our Socials
              </h5>
              <div className="flex items-center gap-6">
                <a
                  href="https://x.com/metanews_com?s=09"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter"
                  className="text-white"
                >
                  <Image
                    src="/images/footer/x.png"
                    alt="twitter"
                    width={20}
                    height={20}
                    className="size-5"
                  />
                </a>
                <a
                  href="https://t.me/MetaNewsCom"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Telegram"
                  className="text-white"
                >
                  <Send className="size-5" />
                </a>
                <a
                  href="https://www.youtube.com/@MetaNewsCOM"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Youtube"
                  className="text-white"
                >
                  <Youtube className="size-5" />
                </a>
                <a
                  href="https://www.instagram.com/metanewsblockchain?igsh=YXEyZHpvbGl4MWwy"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="text-white"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="size-5"
                    viewBox="0 0 24 24"
                  >
                    <path fill="#fff" d="M16 7a1 1 0 1 1 2 0a1 1 0 0 1-2 0" />
                    <path
                      fill="#fff"
                      fillRule="evenodd"
                      d="M12 7.25a4.75 4.75 0 1 0 0 9.5a4.75 4.75 0 0 0 0-9.5M8.75 12a3.25 3.25 0 1 1 6.5 0a3.25 3.25 0 0 1-6.5 0"
                      clipRule="evenodd"
                    />
                    <path
                      fill="#fff"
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
                  className="text-white"
                >
                  <Github className="size-5" />
                </a>
              </div>
            </div>

            <p className="font-spaceGrotesk text-center text-[11px] font-normal leading-[150%] tracking-[0%] text-white pt-[30px] border-t-[0.5px] border-white">
              © 2025 Metanews. All rights reserved.
            </p>
          </div>

          {/* Tablet + Desktop Footer (restored & responsive) */}
          <div className="hidden md:block mt-[50px]">
            {/* Four Columns Layout */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 lg:gap-8">
              {/* Column 1 - Branding */}
              <div className="flex flex-col gap-4 lg:gap-5">
                <div className="flex items-center gap-2 lg:gap-3">
                  <Image
                    src="/images/logo-small.svg"
                    alt="logo"
                    width={47}
                    height={47}
                    className="size-12 object-contain"
                  />
                  <Image
                    src="/images/metanews-logo-text.svg"
                    alt="logo"
                    width={140}
                    height={24}
                    className="w-auto h-5 lg:h-7 object-contain"
                  />
                </div>
                <p className="font-spaceGrotesk text-[14px] md:text-[15px] lg:text-[16px] font-normal leading-[142%] text-white">
                  Be part of building a future where every AI interaction is
                  verified, trusted, and transparent.
                </p>
              </div>

              {/* Column 2 - Quick Links */}
              <div className="flex flex-col gap-4 lg:gap-5">
                <h5 className="font-spaceGrotesk text-[16px] md:text-[17px] lg:text-[18px] font-bold text-white md:pl-0 lg:pl-14">
                  Quick Links
                </h5>
                <ul className="flex flex-col gap-3 lg:gap-4 md:pl-0 lg:pl-14">
                  {[
                    // { label: 'Presale', href: '/presale' },
                    // { label: 'Staking', href: '/staking' },
                    { label: 'Whitepaper', href: '/whitepaper' }
                    // { label: 'Referral', href: '/referral' }
                  ].map(link => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-[14px] font-spaceGrotesk font-normal text-white hover:underline"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 3 - Docs */}
              <div className="flex flex-col gap-4 lg:gap-5">
                <h5 className="font-spaceGrotesk text-[16px] md:text-[17px] lg:text-[18px] font-bold text-white">
                  Docs
                </h5>
                <ul className="flex flex-col gap-3 lg:gap-4">
                  <li>
                    <Link
                      href="/public-token-sale-offer"
                      className="text-[14px] font-spaceGrotesk text-white hover:underline"
                    >
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/public-token-sale-offer"
                      className="text-[14px] font-spaceGrotesk text-white hover:underline"
                    >
                      Risk Disclosure
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/terms-of-service"
                      className="text-[14px] font-spaceGrotesk text-white hover:underline"
                    >
                      Terms of Service
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/public-token-sale-offer"
                      className="text-[14px] font-spaceGrotesk text-white hover:underline"
                    >
                      Anti-Money Laundering
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Column 4 - Socials */}
              <div className="flex flex-col gap-4 lg:gap-5">
                <h5 className="font-spaceGrotesk text-[16px] md:text-[17px] lg:text-[18px] font-bold text-white">
                  Join Our Socials
                </h5>
                <div className="flex items-center gap-4 lg:gap-6">
                  <a
                    href="https://x.com/metanews_com?s=09"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Twitter"
                    className="text-white transition-all duration-200 ease-in-out hover:scale-110"
                  >
                    <Image
                      src="/images/footer/x.png"
                      alt="twitter"
                      width={20}
                      height={20}
                      className="size-5 lg:size-6"
                    />
                  </a>
                  <a
                    href="https://www.instagram.com/metanewsblockchain?igsh=YXEyZHpvbGl4MWwy"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="text-white transition-all duration-200 ease-in-out hover:scale-110"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="size-5 lg:size-6"
                      viewBox="0 0 24 24"
                    >
                      <path fill="#fff" d="M16 7a1 1 0 1 1 2 0a1 1 0 0 1-2 0" />
                      <path
                        fill="#fff"
                        fillRule="evenodd"
                        d="M12 7.25a4.75 4.75 0 1 0 0 9.5a4.75 4.75 0 0 0 0-9.5M8.75 12a3.25 3.25 0 1 1 6.5 0a3.25 3.25 0 0 1-6.5 0"
                        clipRule="evenodd"
                      />
                      <path
                        fill="#fff"
                        fillRule="evenodd"
                        d="M17.258 2.833a47.7 47.7 0 0 0-10.516 0c-2.012.225-3.637 1.81-3.873 3.832a46 46 0 0 0 0 10.67c.236 2.022 1.86 3.607 3.873 3.832a47.8 47.8 0 0 0 10.516 0c2.012-.225 3.637-1.81 3.873-3.832a46 46 0 0 0 0-10.67c-.236-2.022-1.86-3.607-3.873-3.832m-10.35 1.49a46.2 46.2 0 0 1 10.184 0c1.33.15 2.395 1.199 2.55 2.517a44.4 44.4 0 0 1 0 10.32a2.89 2.89 0 0 1-2.55 2.516a46.2 46.2 0 0 1-10.184 0a2.89 2.89 0 0 1-2.55-2.516a44.4 44.4 0 0 1 0-10.32a2.89 2.89 0 0 1 2.55-2.516"
                        clipRule="evenodd"
                      />
                    </svg>
                  </a>
                  <a
                    href="https://t.me/MetaNewsCom"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Telegram"
                    className="text-white transition-all duration-200 ease-in-out hover:scale-110"
                  >
                    <Send className="size-5 lg:size-6" />
                  </a>
                  <a
                    href="https://github.com/MetaNews-Presale"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="text-white transition-all duration-200 ease-in-out hover:scale-110"
                  >
                    <Github className="size-5 lg:size-6" />
                  </a>
                </div>
              </div>
            </div>

            {/* Partner Logos */}
            <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-7 mt-10">
              <div className="flex items-center gap-2">
                <Image
                  src="/images/footer/certik.png"
                  alt="CERTIK"
                  width={100}
                  height={10}
                  className="size-10 lg:size-34 object-contain"
                />
              </div>
              <div className="flex items-center gap-2">
                <Image
                  src="/images/footer/solidproof.png"
                  alt="SOLID Proof"
                  width={60}
                  height={60}
                  className="size-10 lg:size-34 object-contain"
                />
              </div>
              <div className="flex items-center gap-2">
                <Image
                  src="/images/footer/coinsult.png"
                  alt="Coinsult"
                  width={60}
                  height={60}
                  className="size-10 lg:size-34 object-contain"
                />
              </div>
            </div>

            {/* Separator */}
            <div className="border-t border-gray-400 mb-8 lg:mb-5" />

            {/* Copyright */}
            <p className="font-spaceGrotesk text-center text-[13px] md:text-[14px] lg:text-[15px] font-normal leading-[150%] tracking-[0%] text-white">
              © 2025 Metanews. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
