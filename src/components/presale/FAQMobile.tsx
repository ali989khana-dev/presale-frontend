'use client';
import { useState } from 'react';

const faqData = [
  { question: 'What is MetaNews?', answer: 'Metanews is a payment network that enables individuals and businesses to pay fiat into any bank account around the world using crypto.' },
  { question: 'Is MetaNews Secure?', answer: 'Yes, Metanews uses advanced blockchain technology and security protocols to ensure all transactions are secure and transparent.', defaultOpen: true },
  { question: 'Has the smart contract been audited?', answer: 'Yes, our smart contracts have been thoroughly audited by leading security firms to ensure maximum safety and reliability.' },
  { question: 'How do I become a VIP Member?', answer: 'VIP membership is available for early supporters and large contributors. Contact our team for more information about VIP benefits and requirements.' }
];

export default function FAQMobile() {
  const [openItems, setOpenItems] = useState<number[]>(
    [faqData.findIndex(x => x.defaultOpen)] // opens item with defaultOpen=true
      .filter(i => i >= 0)
  );

  const toggleItem = (index: number) =>
    setOpenItems(prev => (prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]));

  return (
    <section className="w-full bg-black pt-12 sm:pt-16 px-4">
      {/* constrain to Figma mobile width */}
      <div className="mx-auto w-full max-w-[343px]">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="font-spaceGrotesk text-[30px] leading-[34px] font-semibold tracking-[-0.2px] text-white">
            Frequently Asked <span className="block">Questions</span>
          </h2>
          <p className="mt-5 mb-10 text-[15px] leading-[22px] text-[#FFFFFF]">
            Below are commonly asked questions from our members about the project and ecosystem
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-3">
          {faqData.map((item, index) => {
            const isOpen = openItems.includes(index);

            return (
              <div
                key={index}
                className="rounded-lg border border-white/10 shadow-[0_6px_20px_rgba(0,0,0,0.25)]"
                style={{
                  // Figma gradient
                  background: 'linear-gradient(257deg, #0E0C19 1.45%, #14192F 95%)'
                }}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${index}`}
                  onClick={() => toggleItem(index)}
                  className="w-full px-4 py-4 text-left flex items-center justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 rounded-lg"
                >
                  <span className="font-spaceGrotesk font-medium text-[19px] leading-[24px] text-white/95 pr-3">
                    {item.question}
                  </span>

                  {/* Circular +/- control per Figma */}
                  <div className="flex-shrink-0 w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm grid place-items-center">
                    <span className="text-[#C7C7C7] text-[34px] leading-none font-medium tracking-[-0.5px]">
                       {isOpen ? '−' : '+'}
                    </span>
                  </div>

                </button>

                {isOpen && (
                  <div
                    id={`faq-panel-${index}`}
                    className="px-4 pb-4 pt-1 text-white/80 text-[16px] leading-[24px]"
                  >
                    {item.answer}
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
