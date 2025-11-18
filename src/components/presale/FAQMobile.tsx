'use client';
import { useState } from 'react';

const faqData = [
  {
    question: 'What is Metanews?',
    answer:
      'Metanews is a payment network that enables individuals and businesses to pay fiat into any bank account around the world using crypto.'
  },
  {
    question: 'Is Metanews Secure?',
    answer:
      'Yes, Metanews uses advanced blockchain technology and security protocols to ensure all transactions are secure and transparent.',
    defaultOpen: true
  },
  {
    question: 'Has the smart contract been audited?',
    answer:
      'Yes, our smart contracts have been thoroughly audited by leading security firms to ensure maximum safety and reliability.'
  },
  {
    question: 'How do I become a VIP Member?',
    answer:
      'VIP membership is available for early supporters and large contributors. Contact our team for more information about VIP benefits and requirements.'
  }
];

export default function FAQMobile() {
  const [openItems, setOpenItems] = useState<number[]>(
    [faqData.findIndex(x => x.defaultOpen)].filter(i => i >= 0)
  );

  const toggleItem = (index: number) =>
    setOpenItems(prev =>
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );

  return (
    <section className="w-full bg-black pt-12 sm:pt-16 px-4 md:px-8 lg:px-10 lg:pb-10">
      {/* Container: tight on mobile, comfy on tablets, wide on desktop */}
      <div className="mx-auto w-full max-w-[360px] sm:max-w-[560px] md:max-w-[820px] lg:max-w-[1110px]">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <h2
            className="
              font-spaceGrotesk font-semibold text-white tracking-[-0.2px]
              leading-tight text-balance break-words
              text-[clamp(26px,6vw,34px)]
              sm:text-[clamp(30px,5vw,42px)]
              md:text-[clamp(36px,4.2vw,56px)]
              lg:text-[74px] lg:leading-[1.02]
            "
          >
            Frequently Asked <span className="block md:inline">Questions</span>
          </h2>

          <p
            className="
              mt-4 md:mt-5 lg:mt-6
              text-[#FFFFFF]
              text-[clamp(14px,3.6vw,15px)]
              sm:text-[clamp(14px,2.6vw,16px)]
              md:text-[18px]
              leading-[1.5]
              text-white/90
            "
          >
            Below are commonly asked questions from our members about the
            project and ecosystem
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-3 sm:space-y-4 md:space-y-5">
          {faqData.map((item, index) => {
            const isOpen = openItems.includes(index);

            return (
              <div
                key={index}
                className="
                  rounded-lg border border-white/10
                  shadow-[0_6px_20px_rgba(0,0,0,0.25)]
                  will-change-transform
                "
                style={{
                  background:
                    'linear-gradient(257deg, #0E0C19 1.45%, #14192F 95%)'
                }}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${index}`}
                  onClick={() => toggleItem(index)}
                  className="
                    w-full text-left flex items-center justify-between
                    rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30
                    px-4 py-4 sm:px-5 sm:py-5 md:px-6 md:py-5
                  "
                >
                  <span
                    className="
                      font-spaceGrotesk font-medium text-white/95 pr-3
                      text-[clamp(16px,4.2vw,18px)]
                      sm:text-[clamp(18px,3.6vw,20px)]
                      md:text-[21px]
                      leading-[1.25]
                    "
                  >
                    {item.question}
                  </span>

                  {/* Circular +/- control */}
                  <div
                    className="
                      flex-shrink-0 grid place-items-center rounded-full bg-white/20 backdrop-blur-sm
                      w-9 h-9 sm:w-10 sm:h-10 md:w-10 md:h-10
                    "
                  >
                    <span className="text-[#C7C7C7] text-[32px] sm:text-[34px] md:text-[36px] leading-none font-medium tracking-[-0.5px]">
                      {isOpen ? '−' : '+'}
                    </span>
                  </div>
                </button>

                {isOpen && (
                  <div
                    id={`faq-panel-${index}`}
                    className="
                      px-4 pb-4 pt-1 sm:px-5 sm:pb-5 md:px-6 md:pb-5
                      text-white/80
                      text-[clamp(14px,3.8vw,16px)]
                      sm:text-[clamp(15px,3vw,16px)]
                      md:text-[18px]
                      leading-[1.5]
                    "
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
