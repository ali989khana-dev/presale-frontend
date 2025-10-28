import React from 'react';
import Image from 'next/image';

export default function PublicTokenSaleOfferPage() {
  return (
    <main className="container mx-auto px-4 pt-24 pb-12 max-w-6xl">
      {/* Hero Section */}
      <div className="text-center mb-8">
        {/* Central Graphic */}
        <div className="relative mb-8">
          <div className="w-48 h-48 mx-auto relative flex items-center justify-center">
            <Image
              src="/images/footer/circle-animation.png"
              alt="spinning circle"
              width={192}
              height={192}
              className="absolute w-48 h-48 animate-spin"
            />
            <Image
              src="/images/footer/Group.svg"
              alt="logo"
              width={96}
              height={96}
              className="relative w-24 h-24 object-contain z-10"
            />
          </div>
        </div>

        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-bold font-spaceGrotesk text-white mb-4 uppercase tracking-wider">
          Public Token Sale Offer
        </h1>

        {/* Date */}
        <p className="text-white/80 text-lg font-spaceGrotesk">
          August 1, 2025
        </p>
      </div>

      {/* Terms Sections */}
      <div className="space-y-12">
        {/* Section S.01 */}
        <div className="relative">
          <div className="mb-4">
            <div className="bg-[#009DFF] text-white px-3 py-1 rounded-lg text-sm font-medium inline-block">
              S.01
            </div>
          </div>
          <div className="mb-6">
            <p className="text-white/90 leading-relaxed text-base font-spaceGrotesk">
              Welcome to the public token sale of $MET token, a non-financial
              utility token offered by Metanews a legal entity incorporated
              under the laws of the Republic of Arab Emirates. This Public Token
              Sale Offer (“Offer”) governs your purchase of $MET tokens directly
              through our website metanews.com (the “Website”). By accessing the
              Website or purchasing $MET tokens, you acknowledge that you have
              read, understood, and agree to be bound by this Offer. If you do
              not agree with any part of this Offer, do not purchase $MET
              tokens.
            </p>
          </div>
          <div className="mt-6 border-t border-white/10"></div>
        </div>

        {/* Section S.02 */}
        <div className="relative">
          <div className="mb-4">
            <div className="bg-[#009DFF] text-white px-3 py-1 rounded-lg text-sm font-medium inline-block">
              S.02
            </div>
          </div>
          <div className="mb-6">
            <p className="text-white/90 leading-relaxed text-base font-spaceGrotesk">
              Nothing in this Offer constitutes an offering of securities, a
              prospectus, or investment solicitation in any jurisdiction. This
              Offer does not constitute legal, financial, business, or tax
              advice. You should consult your own advisors before participating
              in the token sale. Purchasing $MET tokens is at your own risk, and
              you should only proceed if you fully understand this Offer and are
              capable of assuming the risks.
            </p>
          </div>
          <div className="mt-6 border-t border-white/10"></div>
        </div>

        {/* Section S.03 */}
        <div className="relative">
          <div className="mb-4">
            <div className="bg-[#009DFF] text-white px-3 py-1 rounded-lg text-sm font-medium inline-block">
              S.03
            </div>
          </div>
          <div className="mb-6">
            <p className="text-white/90 leading-relaxed text-base font-spaceGrotesk">
              The tokens are intended for use within the specified ecosystem and
              may not have any value outside of that context. Participants
              should be aware that the functionality of the tokens may evolve,
              and there could be limitations imposed by regulatory frameworks.
            </p>
          </div>
        </div>
      </div>

      {/* Token Sale Details Section */}
      <div className="mt-16">
        <h2 className="text-2xl md:text-3xl font-bold font-spaceGrotesk text-white mb-15 ">
          Description of $MET token
        </h2>
      </div>

      {/* Additional Terms Sections */}
      <div className="space-y-12">
        {/* Section S.04 */}
        <div className="relative">
          <div className="mb-4">
            <div className="bg-[#009DFF] text-white px-3 py-1 rounded-lg text-sm font-medium inline-block">
              S.04
            </div>
          </div>
          <div className="mb-6">
            <p className="text-white/90 leading-relaxed text-base font-spaceGrotesk">
              By participating in the token sale, you acknowledge and agree to
              comply with all applicable laws and regulations in your
              jurisdiction. The Offer may be subject to changes and updates,
              which will be communicated through official channels.
            </p>
          </div>
          <div className="mt-6 border-t border-white/10"></div>
        </div>

        {/* Section S.05 */}
        <div className="relative">
          <div className="mb-4">
            <div className="bg-[#009DFF] text-white px-3 py-1 rounded-lg text-sm font-medium inline-block">
              S.05
            </div>
          </div>
          <div className="mb-6">
            <p className="text-white/90 leading-relaxed text-base font-spaceGrotesk">
              All transactions are final and non-refundable. Ensure that you
              carefully read and understand the terms and conditions associated
              with the token sale before making any commitments.
            </p>
          </div>
          <div className="mt-6 border-t border-white/10"></div>
        </div>

        {/* Section S.06 */}
        <div className="relative">
          <div className="mb-4">
            <div className="bg-[#009DFF] text-white px-3 py-1 rounded-lg text-sm font-medium inline-block">
              S.06
            </div>
          </div>
          <div className="mb-6">
            <p className="text-white/90 leading-relaxed text-base font-spaceGrotesk">
              In the event of a dispute, the resolution process will be governed
              by the laws of the jurisdiction specified in the Offer documents.
              It is advised to maintain clear records of your transactions for
              future reference.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
