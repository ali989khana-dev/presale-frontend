'use client';

import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { wrapButtonWithStaging } from '@/utils/staging';

// ---- Data -------------------------------------------------------------
const faqData = [
  {
    question: 'What is Metanews?',
    answer:
      'Metanews is a payment network that enables individuals and businesses to pay fiat into any bank account around the world using crypto.',
    defaultOpen: true
  },
  {
    question: 'Is Metanews secure?',
    answer:
      'Yes, Metanews uses advanced blockchain technology and security protocols to ensure all transactions are secure and transparent.'
  },
  {
    question: 'Has the smart contract been audited?',
    answer:
      'Yes, our smart contracts have been thoroughly audited by leading security firms to ensure maximum safety and reliability.'
  },
  {
    question: 'What is the Smart Contract Address?',
    answer:
      'The smart contract address will be published on our official channels before the presale launch for transparency and verification.'
  },
  {
    question: 'How do I become a VIP Member?',
    answer:
      'VIP membership is available for early supporters and large contributors. Contact our team for more information about VIP benefits and requirements.'
  }
];

const categories = ['General', 'Presale', 'Dashboard', 'Other'] as const;

// ---- Component --------------------------------------------------------
export default function FAQ() {
  const [activeCategory, setActiveCategory] =
    useState<(typeof categories)[number]>('General');

  // Open the first item by default (to exactly match the screenshot)
  const [openItems, setOpenItems] = useState<number[]>([0]);

  const toggleItem = (index: number) => {
    setOpenItems(prev =>
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  // The demo shows the same questions under the General tab.
  const itemsForCategory = useMemo(() => {
    return faqData;
  }, [activeCategory]);

  return (
    <section className="min-h-screen w-full flex items-start md:items-center py-12 sm:py-16 px-3 sm:px-4 overflow-x-hidden bg-[url('/images/presale/whymetanews/background.png')] bg-white bg-cover bg-center bg-no-repeat">
      <div className="mx-auto w-full max-w-7xl">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-12 ">
          <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-gray-900 mb-4 md:mb-5">
            Frequently Asked Questions
          </h2>
          <p className="text-base sm:text-lg text-black max-w-2xl mx-auto">
            Below are commonly asked questions from our members about the
            project and ecosystem.
          </p>
        </div>

        {/* Tabs */}
        <div
          role="tablist"
          aria-label="FAQ categories"
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-9"
        >
          {categories.map(category => {
            const isActive = activeCategory === category;
            return (
              <Button
                key={category}
                variant={isActive ? 'default' : 'outline'}
                onClick={wrapButtonWithStaging(
                  () => setActiveCategory(category),
                  'FAQ Category Filter'
                )}
                role="tab"
                aria-selected={isActive}
                className={[
                  'cursor-pointer px-7 sm:px-8 py-3.5 rounded-lg text-base font-semibold transition-colors',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2',
                  'border',

                  isActive
                    ? 'bg-[#1185FE] text-white hover:bg-[#1185FE] hover:text-white border-transparent'
                    : 'bg-white text-black hover:bg-gray-50 hover:text-black !border-black'
                ].join(' ')}
              >
                {category}
              </Button>
            );
          })}
        </div>

        {/* FAQ Items */}
        <div className="space-y-4 sm:space-y-5 max-w-[1000px] mx-auto">
          {itemsForCategory.map((item, index) => {
            const isOpen = openItems.includes(index);

            return (
              <div
                key={index}
                className={[
                  // Gradient border when open, subtle gray border when closed — matches the screenshot
                  'relative rounded-lg',
                  isOpen
                    ? 'p-[2px] bg-gradient-to-r from-[#FFA742] via-[#FFD07A] to-[#3B82F6]'
                    : 'border border-[#00000099]/60'
                ].join(' ')}
              >
                <div className="rounded-[11px] bg-white overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${index}`}
                    onClick={() => toggleItem(index)}
                    className="w-full cursor-pointer px-6 sm:px-7 py-5 md:py-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2\"
                  >
                    <span className="font-semibold text-black text-lg sm:text-xl">
                      {item.question}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="h-6 w-6 text-[#1185FE]" />
                    ) : (
                      <ChevronDown className="h-6 w-6 text-black" />
                    )}
                  </button>

                  {isOpen && (
                    <div
                      id={`faq-panel-${index}`}
                      className="px-6 sm:px-7 pb-5 pt-4 sm:pt-5 text-black text-base sm:text-lg"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>

                {/* Small decorative corner icon exactly like the mock (top-right) */}
                {isOpen && (
                  <div className="pointer-events-none absolute -top-px right-3 sm:right-4 translate-y-[-50%] bg-white">
                    {/* The chevron-up already indicates open; this decorative element mirrors the screenshot */}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
