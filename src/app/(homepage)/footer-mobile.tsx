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
    <footer className="bg-[#010205] pt-[55px] pb-[30px] md:pt-[88px] px-4 md:px-[60px]">
      <h1 className="text-[30px] font-bold text-center leading-[106%] tracking-[-0.3%] text-white">
        Legal & Compliance Information
      </h1>
      <div className="max-w-7xl mx-auto mt-7">
        {/* Legal Disclaimer Section */}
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
            <AccordionTrigger> Risk Warning</AccordionTrigger>
            <AccordionContent className="flex flex-col gap-4 text-balance">
              <p>
                Cryptocurrency trading and token purchases involve substantial
                risk and may result in complete loss of capital. Digital assets
                are highly volatile and may not be suitable for all investors.
                These risks apply to the purchase and holding of Metanews tokens
                during our token sale events.
              </p>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem
            value="item-2"
            className="border-white border-b-[0.5px]"
          >
            <AccordionTrigger> Legal Disclaimer</AccordionTrigger>
            <AccordionContent className="flex flex-col gap-4 text-balance">
              <p>
                Metanews tokens have no intrinsic value, are not backed by
                physical assets, and do not provide ownership rights, dividends,
                profit-sharing, voting power, governance rights, or redemption
                claims against the Company. They are not securities, financial
                instruments, or legal tender in any jurisdiction. Metanews
                tokens are utility tokens designed for future use within our
                planned AI-powered news verification platform ecosystem,
                currently under development. Metanews provides no investment
                advice and assumes no liability for financial losses. Always
                conduct thorough research before making any decisions.
              </p>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem
            value="item-3"
            className="border-white border-b-[0.5px]"
          >
            <AccordionTrigger>Token Sale Disclaimer</AccordionTrigger>
            <AccordionContent className="flex flex-col gap-4 text-balance">
              <p>
                References to pricing phases or sale structures are part of our
                access-based distribution model and do not constitute investment
                advice, profit expectations, or financial guarantees. Metanews
                tokens are not marketed or offered as investment products.
              </p>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem
            value="item-4"
            className="border-white border-b-[0.5px]"
          >
            <AccordionTrigger className="text-[16px] font-medium leading-[132%] tracking-[0%] text-white font-spaceGrotesk">
              Jurisdiction Notice
            </AccordionTrigger>
            <AccordionContent className="flex flex-col gap-4 text-balance">
              <p>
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

        {/* Logo and title section */}
        <div className="flex flex-col gap-3 mt-[34px]">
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
          <h2 className="font-spaceGrotesk text-[16px] font-medium leading-[142%] tracking-[0%] text-white">
            Be part of the future of verified AI
          </h2>
        </div>

        {/* Links section */}
        <ul className="flex flex-col gap-5 mt-[34px]">
          <h5 className="font-spaceGrotesk text-[16px] font-bold leading-[100%] tracking-[0%] text-white">
            Quick Links
          </h5>
          {[
            { label: 'Presale', href: '/presale' },
            { label: 'Staking', href: '/staking' },
            { label: 'Referral', href: '/referral' },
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

        {/* Policies links section */}
        <ul className="flex flex-col gap-5 mt-[26px]">
          <h5 className="font-spaceGrotesk text-[16px] font-bold leading-[100%] tracking-[0%] text-white">
            Docs
          </h5>
          <li>
            <Link
              href="/terms-of-service"
              className="text-[14px] font-spaceGrotesk font-normal leading-[100%] text-white tracking-[0%] transition-all duration-200 ease-in-out active:scale-95 cursor-pointer hover:underline"
            >
              Terms of Service
            </Link>
          </li>
          <li>
            <Link
              href="/public-token-sale-offer"
              className="text-[14px] font-spaceGrotesk font-normal leading-[100%] text-white tracking-[0%] transition-all duration-200 ease-in-out active:scale-95 cursor-pointer hover:underline"
            >
              Privacy Policy
            </Link>
          </li>
          <li>
            <Link
              href="/public-token-sale-offer"
              className="text-[14px] font-spaceGrotesk font-normal leading-[100%] text-white tracking-[0%] transition-all duration-200 ease-in-out active:scale-95 cursor-pointer hover:underline"
            >
              Risk Disclosure
            </Link>
          </li>
          <li>
            <Link
              href="/public-token-sale-offer"
              className="text-[14px] font-spaceGrotesk font-normal leading-[100%] text-white tracking-[0%] transition-all duration-200 ease-in-out active:scale-95 cursor-pointer hover:underline"
            >
              Anti-Money Laundering
            </Link>
          </li>
        </ul>

        {/* Join Our Socials section */}
        <div className="mt-6 mb-12 flex flex-col gap-[25px]">
          <h5 className="font-spaceGrotesk text-[16px] font-bold leading-[100%] tracking-[0%] text-white">
            Join Our Socials
          </h5>
          <div className="flex items-center gap-6">
            <a
              href="https://x.com/metanews_com?s=09"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter"
              className=" text-white"
            >
              <Image
                src="/images/footer/x.png"
                alt="twitter"
                width={20}
                height={20}
                className="transition-all duration-200 ease-in-out active:scale-95 cursor-pointer size-5"
              />
            </a>
            <a
              href="https://t.me/MetaNewsCom"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
              className=" text-white"
            >
              <Send className="size-5" />
            </a>
            <a
              href="https://www.youtube.com/@MetaNewsCOM"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Youtube"
              className=" text-white"
            >
              <Youtube className="size-5" />
            </a>
            <a
              href="https://www.instagram.com/metanewsblockchain?igsh=YXEyZHpvbGl4MWwy"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className=" text-white"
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
              className=" text-white"
            >
              <Github className="size-5" />
            </a>
          </div>
        </div>

        <p className="font-spaceGrotesk text-center text-[11px] font-normal leading-[150%] tracking-[0%] text-white pt-[30px] border-t-[0.5px] border-white">
          © 2025 MetaNews. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
