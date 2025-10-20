import { ArrowLeftIcon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const ComingSoon = () => {
  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-custom-radial"></div>

      {/* Animated background elements */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-r from-[#FF7B07]/20 to-[#1185fe]/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-r from-[#1185fe]/20 to-[#FF7B07]/20 rounded-full blur-3xl animate-pulse delay-1000"></div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        {/* Main content container */}
        <div className="text-center max-w-4xl mx-auto">
          {/* Logo/Brand */}
          <div className="mb-8">
            <div className="mb-6 flex items-center justify-center">
              <Image
                src="/images/icons/logo.png"
                alt="logo"
                width={185.25}
                height={48}
                className="w-[185.25px] h-[48px] object-contain"
              />
            </div>
          </div>

          {/* Main heading */}
          <h1 className="font-spaceGrotesk text-white text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
            Coming
            <span className="bg-gradient-to-r from-[#FF7B07] to-[#1185fe] bg-clip-text text-transparent">
              {' '}
              Soon
            </span>
          </h1>

          {/* Subtitle */}
          <p className="font-spaceGrotesk text-white/80 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
            We&apos;re working hard to bring you something amazing. Get ready
            for the future of decentralized news and content verification.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link
              href="/"
              className="font-spaceGrotesk flex items-center gap-2 cursor-pointer button-gradient border-[0.55px] border-[#FF7B07] rounded-full py-4 px-8 text-white text-lg font-medium hover:scale-105 transition-transform duration-200"
            >
              <ArrowLeftIcon className="w-5 h-5" /> Go Back
            </Link>
            {/* <button className="font-spaceGrotesk rounded-full border-[0.55px] border-white/30 bg-[#00000033] py-4 px-8 text-white text-lg font-medium hover:bg-white/10 transition-colors duration-200">
              Learn More
            </button> */}
          </div>

          {/* Social links */}
          <div className="flex items-center justify-center gap-6">
            <a
              href="#"
              className="button-glass w-12 h-12 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-200"
            >
              <svg
                className="w-5 h-5 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
              </svg>
            </a>
            <a
              href="#"
              className="button-glass w-12 h-12 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-200"
            >
              <svg
                className="w-5 h-5 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
              </svg>
            </a>
            <a
              href="#"
              className="button-glass w-12 h-12 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-200"
            >
              <svg
                className="w-5 h-5 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          </div>

          {/* Footer text */}
          <div className="mt-12">
            <p className="font-spaceGrotesk text-white/50 text-sm">
              &copy; 2024 Meta News. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComingSoon;
