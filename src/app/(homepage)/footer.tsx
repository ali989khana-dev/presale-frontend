import { Github, Send } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#111111] py-[40px] md:pt-[88px] md:pb-[60px] px-4 md:px-[60px]">
      <div className="max-w-7xl mx-auto">
        {/* Legal Disclaimer Section */}
        <div className="border-b border-[#2D2D2D] pb-[60px] mb-[60px]">
          <div className="max-w-4xl mx-auto space-y-6 text-white/80">
            <div>
              <h3 className="font-spaceGrotesk text-[16px] font-semibold">
                Risk Warning
              </h3>
              <p className="font-spaceGrotesk text-[14px] leading-[20px]">
                Cryptocurrency trading and token purchases involve substantial
                risk and may result in complete loss of capital. Digital assets
                are highly volatile and may not be suitable for all investors.
                These risks apply to the purchase and holding of Metanews tokens
                during our token sale events.
              </p>
            </div>

            <div>
              <h3 className="font-spaceGrotesk text-[16px] font-semibold mb-3">
                Legal Disclaimer
              </h3>
              <p className="font-spaceGrotesk text-[14px] leading-[20px]">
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
            </div>

            <div>
              <h3 className="font-spaceGrotesk text-[16px] font-semibold mb-3">
                Token Sale Disclaimer
              </h3>
              <p className="font-spaceGrotesk text-[14px] leading-[20px]">
                References to pricing phases or sale structures are part of our
                access-based distribution model and do not constitute investment
                advice, profit expectations, or financial guarantees. Metanews
                tokens are not marketed or offered as investment products.
              </p>
            </div>

            <div>
              <h3 className="font-spaceGrotesk text-[16px] font-semibold mb-3">
                Jurisdiction Notice
              </h3>
              <p className="font-spaceGrotesk text-[14px] leading-[20px]">
                Participation in Metanews token sales and platform access are
                prohibited for residents, nationals, or entities in the United
                Arab Emirates, United States, Iran, Cuba, Crimea, sanctioned
                territories, or jurisdictions where such activities violate
                local laws. VPN usage to circumvent these restrictions is
                strictly prohibited. Metanews tokens are not intended for
                distribution in jurisdictions where such activity contravenes
                local regulations.
              </p>
            </div>

            <p className="font-spaceGrotesk text-[12px] leading-[18px] text-[#808080] pt-4 border-t border-[#2D2D2D]">
              By using this website, you acknowledge that you have read,
              understood, and agreed to our{' '}
              <Link
                href="#"
                className="text-[#3FA7FF] hover:underline transition-colors"
              >
                Terms of Service
              </Link>
              ,{' '}
              <Link
                href="#"
                className="text-[#3FA7FF] hover:underline transition-colors"
              >
                Privacy Policy
              </Link>
              ,{' '}
              <Link
                href="#"
                className="text-[#3FA7FF] hover:underline transition-colors"
              >
                Risk Disclosure
              </Link>{' '}
              and{' '}
              <Link
                href="#"
                className="text-[#3FA7FF] hover:underline transition-colors"
              >
                Anti-Money Laundering
              </Link>{' '}
              policies.
            </p>
          </div>
        </div>
        <div className="flex flex-col lg:flex-row items-center justify-center gap-[70px]">
          <div className="flex items-center gap-4">
            <div className="relative bg-[url('/images/footer/two.png')] bg-cover bg-center w-[340px] h-[260px] md:w-[540px] md:h-[400px] lg:w-[340px] lg:h-[260px] xl:w-[540px] xl:h-[400px] flex items-center justify-center">
              <Image
                src="/images/footer/circle-animation.png"
                alt="logo"
                width={540}
                height={540}
                className="absolute size-full w-[260px] h-[260px] md:w-[500px] md:h-[500px] lg:w-[260px] lg:h-[260px] xl:w-[500px] xl:h-[500px] animate-spin transform translate-x-3"
              />
              <Image
                src="/images/footer/Group.svg"
                alt="logo"
                width={340}
                height={340}
                sizes="340px"
                className="absolute object-cover w-[230px] h-[230px] top-1/2 left-1/2"
                style={{
                  transform: 'translateX(calc(-50% + 15px)) translateY(-50%)'
                }}
                priority
                quality={90}
              />
            </div>
          </div>
          <div className="flex flex-col items-center lg:items-start">
            <h2 className="w-full font-spaceGrotesk max-w-[461px] text-[30px] text-center lg:text-start md:text-[40px] font-medium leading-[109.7%] tracking-[0%] text-white mb-4">
              Be part of the future of verified AI
            </h2>
            <nav aria-label="Footer navigation" className="w-full">
              <ul className="flex flex-wrap justify-center lg:justify-start gap-4 md:gap-6">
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
                      className="text-[#EDEDED] font-spaceGrotesk text-[16px] md:text-[18px] font-normal leading-[24px] tracking-[0%] transition-all duration-200 ease-in-out active:scale-95 cursor-pointer hover:text-blue-500 hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
        <div className="flex flex-col gap-4 lg:gap-0 lg:flex-row items-center justify-between mt-[100px]">
          <p className="font-spaceGrotesk text-[18px] font-normal leading-[24px] tracking-[0%] text-[#EDEDED80]/50">
            © 2025{' '}
            <Image
              src="/images/horizontal.svg"
              alt="Metanews"
              width={130}
              height={30}
              className="inline-block px-2 pb-2"
            />
            . All rights reserved.
          </p>
          <ul className="flex items-center gap-6">
            <li>
              <Link
                href="#"
                className="text-[#3FA7FF] font-spaceGrotesk text-[18px] font-normal leading-[24px] tracking-[0%] transition-all duration-200 ease-in-out active:scale-95 cursor-pointer hover:underline"
              >
                Terms of Service
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="text-[#3FA7FF] font-spaceGrotesk text-[18px] font-normal leading-[24px] tracking-[0%] transition-all duration-200 ease-in-out active:scale-95 cursor-pointer hover:underline"
              >
                Privacy Policy
              </Link>
            </li>
          </ul>
          <div className="flex items-center gap-3">
            <a
              href="https://x.com"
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
              href="https://t.me"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
              className="p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
            >
              <Send className="w-4 h-4" />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
