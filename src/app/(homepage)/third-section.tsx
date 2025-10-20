'use client';
import Image from 'next/image';

const steps = [
  {
    id: 1,
    image: '/images/third-section/step-1.png'
  },
  {
    id: 2,
    image: '/images/third-section/step-2.png'
  },
  {
    id: 3,
    image: '/images/third-section/step-3.png'
  },
  {
    id: 4,
    image: '/images/third-section/step-4.png'
  },
  {
    id: 5,
    image: '/images/third-section/step-5.png'
  }
];

// const benefits = [
//   {
//     icon: "/images/third-section/four.png",
//     iconColor: "text-yellow-400",
//     title: "Stand out from bots and fakes",
//     description: "",
//   },
//   {
//     icon: "/images/third-section/three.png",
//     iconColor: "text-blue-400",
//     title: "Get seen and trusted by real communities",
//     description: "",
//   },
//   {
//     icon: "/images/third-section/two.png",
//     iconColor: "text-purple-400",
//     title: "Unlock access to exclusive features, tools, and forums",
//     description: "",
//   },
//   {
//     icon: "/images/third-section/one.png",
//     iconColor: "text-orange-400",
//     title: "Protect your identity and reputation online",
//     description: "",
//   },
// ];

export default function ThirdSection() {
  return (
    <section className="bg-black pt-[120px] pb-[80px] px-4">
      <div className="max-w-[1226px] mx-auto text-white">
        <p className="font-spaceGrotesk text-[30px] md:text-[36px] font-bold leading-[110%] tracking-[0%]">
          Step-by-Step:
        </p>
        <h1 className="font-spaceGrotesk text-[48px] md:text-[70px] font-bold leading-[110%] tracking-[0%]">
          Our Verification Process
        </h1>
        <p className="mt-6 font-spaceGrotesk text-[16px] md:text-[18px] font-normal leading-[110%] tracking-[0%] max-w-[790px]">
          Verification with
          <Image
            src="/images/trademark.svg"
            alt="Metanews"
            width={130}
            height={30}
            className="inline-block px-2 pb-1"
          />
          is fast, secure, and simple. In just a few seconds, you can:
        </p>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-[6px] place-items-center mt-[90px]">
          {steps.map(step => (
            <Image
              key={step.id}
              src={step.image}
              alt={step.id.toString()}
              width={240}
              height={500}
              className="w-[240px] h-auto"
            />
          ))}
        </div>
      </div>
      {/* <div className="relative xl:bg-[url('/images/third-section/bg-gradient.png')] bg-cover bg-center bg-no-repeat mx-auto w-full max-w-[1322px] h-[806px]">
        <div className="absolute top-[90px] md:top-[144px] left-1/2 -translate-x-1/2 xl:-translate-x-0 xl:left-[150px] size-full max-w-[1036px] mx-auto w-full h-[536px]">
          <div className="bg-[#111111] backdrop-blur-sm rounded-2xl py-7 xl:pt-[59px] xl:pb-[55px] px-[20px] xl:px-[70px] border-2 ;xl:border-4 border-[#474747]">
            <div className="mb-10 md:mb-20">
              <h2 className="text-[30px] md:text-[50px] font-medium leading-[109.7%] tracking-[0%] text-white mb-6">
                Why Verification Matters
              </h2>
              <p className="text-[16px] md:text-[18px] font-normal text-white">
                Being verified helps you:
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 md:gap-14 mb-[50px] md:mb-[90px]">
              {benefits.map((benefit, index) => {
                return (
                  <div key={index} className="flex flex-col gap-2">
                    <Image
                      src={benefit.icon}
                      alt={benefit.title}
                      width={36}
                      height={36}
                    />
                    <h3 className="text-[20px] font-medium leading-[109.7%] tracking-[0%] text-white">
                      {benefit.title}
                    </h3>
                  </div>
                );
              })}
            </div>
            <div className="text-center">
              <p className="text-[18px] font-normal tracking-[0%] text-white">
                Your voice matters more when it&apos;s verified.
              </p>
            </div>
          </div>
        </div>
      </div> */}
      <div className="relative w-full h-full rounded-[10px] overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.00)] mt-4">
        <video
          src="/images/third-section/video.mp4"
          autoPlay
          muted
          loop
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
}
