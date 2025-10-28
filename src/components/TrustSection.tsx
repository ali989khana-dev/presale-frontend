import Image from 'next/image';

const TrustSection = () => {
  return (
    <div className="flex flex-col items-start w-full">
      {/* <h3 className="font-spaceGrotesk text-[28px] md:text-[36px] font-medium leading-[120%] tracking-[0%] text-[#111111] mb-8 text-left">
        Audited and Approved by
      </h3> */}
      <div className="flex items-center justify-between gap-8 w-full">
        {/* CertiK - Completed */}
        <div className="flex flex-col items-center gap-2">
          <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-200 shadow-sm">
            <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0">
              <svg
                className="w-4 h-4 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <Image
              src="/images/certik.svg"
              alt="CertiK"
              width={100}
              height={100}
              className="object-contain brightness-75 contrast-125"
            />
          </div>
          <span className="text-sm font-light text-gray-500">Pending</span>
        </div>

        {/* Coinsult - Pending */}
        <div className="flex flex-col items-center gap-2">
          <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-200 shadow-sm">
            <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
              <svg
                className="w-4 h-4 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <Image
              src="/images/coinsult.svg"
              alt="Coinsult"
              width={100}
              height={100}
              className="object-contain brightness-75 contrast-125"
            />
          </div>
          <span className="text-sm font-medium text-green-500">Approved</span>
        </div>

        {/* SOLIDProof - Pending */}
        <div className="flex flex-col items-center gap-2">
          <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-200 shadow-sm">
            <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0">
              <svg
                className="w-4 h-4 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <Image
              src="/images/solidproof.svg"
              alt="SOLIDProof"
              width={100}
              height={100}
              className="object-contain brightness-75 contrast-125"
            />
          </div>
          <span className="text-sm font-light text-gray-500">Pending</span>
        </div>
      </div>
    </div>
  );
};

export default TrustSection;
