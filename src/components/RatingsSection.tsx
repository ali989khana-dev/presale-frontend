import Image from 'next/image';

const RatingsSection = () => {
  return (
    <div className="flex flex-col items-center">
      <h3 className="font-spaceGrotesk text-[24px] md:text-[30px] font-medium leading-[120%] tracking-[0%] text-[#111111] mb-8 text-center">
        Verified Ratings
      </h3>
      <div className="flex flex-col items-center space-y-6">
        {/* User Avatars */}
        <div className="flex justify-center">
          <Image
            src="/images/ratings/Avatargroup.png"
            alt="User Avatars"
            width={170}
            height={48}
            className="object-contain"
          />
        </div>

        {/* Previous avatar code - commented out */}
        {/* <div className="flex -space-x-2 justify-center">
          {Array.from({ length: 5 }, (_, index) => {
            const backgroundColors = [
              'bg-white', // White for first avatar
              'bg-blue-200', // Light blue for second avatar
              'bg-orange-200', // Light orange for third avatar
              'bg-yellow-100', // Light yellow for fourth avatar
              'bg-pink-200', // Light pink for fifth avatar
            ];
            
            return (
              <div key={index} className={`w-12 h-12 rounded-full border-2 border-white overflow-hidden ${backgroundColors[index]} shadow-md flex items-center justify-center`}>
                <Image
                  src="/images/ratings/rating-logo.svg"
                  alt="User"
                  width={32}
                  height={32}
                  className="object-cover"
                  onError={(e) => {
                    // Fallback to initials if image fails to load
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.nextElementSibling.style.display = 'flex';
                  }}
                />
                <div className="hidden w-full h-full items-center justify-center text-gray-500 text-xs font-medium">
                  U{index + 1}
                </div>
              </div>
            );
          })}
        </div> */}

        {/* Rating Display */}
        <div className="flex items-center gap-3">
          <span className="font-spaceGrotesk text-[20px] font-semibold text-[#111111]">
            4.87/5
          </span>
          <div className="flex items-center gap-1">
            {/* 4 full stars + 1 partial star */}
            {Array.from({ length: 4 }, (_, index) => (
              <svg
                key={index}
                className="w-6 h-6 text-yellow-400"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
            {/* Partial star */}
            <div className="relative">
              <svg
                className="w-6 h-6 text-gray-300"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <div className="absolute top-0 left-0 w-1/2 h-full overflow-hidden">
                <svg
                  className="w-6 h-6 text-yellow-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RatingsSection;
