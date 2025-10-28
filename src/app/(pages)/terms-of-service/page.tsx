import Image from 'next/image';

export default function TermsAndConditionsPage() {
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
          Terms and Conditions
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
              Welcome to the terms and conditions for the $MET token sale, a
              utility token provided by Metanews, a legal entity established
              under the laws of the United Arab Emirates. This document outlines
              the terms governing your purchase of $MET tokens through our
              website, metanews.com. By accessing the website or purchasing $MET
              tokens, you confirm that you have read, understood, and agree to
              these terms. If you disagree with any part of these terms, please
              refrain from purchasing $MET tokens.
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
              This document does not represent an offering of securities, a
              prospectus, or an investment solicitation in any jurisdiction. It
              does not provide legal, financial, business, or tax advice. We
              recommend consulting your own advisors before participating in the
              token sale. Purchasing $MET tokens is done at your own risk, and
              you should only proceed if you fully understand these terms and
              are prepared to accept the associated risks.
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
              The tokens are designed for use within the specified ecosystem and
              may not hold any value outside of that context. Participants
              should be aware that the functionality of the tokens may change,
              and regulatory frameworks may impose certain limitations.
            </p>
          </div>
        </div>
      </div>

      {/* MET Token Description Section */}
      <div className="mt-16">
        <h2 className="text-2xl md:text-3xl font-bold font-spaceGrotesk text-white mb-15 ">
          $MET Token Description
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
              By participating in the token sale, you agree to comply with all
              relevant laws and regulations applicable in your jurisdiction.
              These terms may be updated or modified, and any changes will be
              communicated through official channels.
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
              All transactions are final and non-refundable. Please ensure that
              you thoroughly read and understand the terms and conditions
              related to the token sale before making any commitments.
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
              In case of any disputes, the resolution process will be governed
              by the laws specified in the Offer documents. It is advisable to
              keep clear records of your transactions for future reference.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
