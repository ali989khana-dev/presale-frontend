'use client';

import { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

export default function LanguageSelector() {
  const [isLanguageMenuOpen, setIsLanguageMenuOpen] = useState(false);

  // Close language dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (isLanguageMenuOpen && !target.closest('.language-selector')) {
        setIsLanguageMenuOpen(false);
      }
    };

    if (isLanguageMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isLanguageMenuOpen]);

  return (
    <div className="relative language-selector">
      <button
        type="button"
        onClick={() => setIsLanguageMenuOpen(!isLanguageMenuOpen)}
        className="flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-[#1A1A2E]/50 border border-white/10 hover:bg-white/10 transition-colors h-[46px]"
        aria-label="Select Language"
      >
        {/* US Flag Icon */}
        <div className="w-5 h-4 relative shrink-0">
          <svg
            width="20"
            height="15"
            viewBox="0 0 20 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Red and White Stripes */}
            <rect width="20" height="1.15" fill="#B22234" />
            <rect y="1.15" width="20" height="1.15" fill="#FFFFFF" />
            <rect y="2.3" width="20" height="1.15" fill="#B22234" />
            <rect y="3.45" width="20" height="1.15" fill="#FFFFFF" />
            <rect y="4.6" width="20" height="1.15" fill="#B22234" />
            <rect y="5.75" width="20" height="1.15" fill="#FFFFFF" />
            <rect y="6.9" width="20" height="1.15" fill="#B22234" />
            <rect y="8.05" width="20" height="1.15" fill="#FFFFFF" />
            <rect y="9.2" width="20" height="1.15" fill="#B22234" />
            <rect y="10.35" width="20" height="1.15" fill="#FFFFFF" />
            <rect y="11.5" width="20" height="1.15" fill="#B22234" />
            <rect y="12.65" width="20" height="1.15" fill="#FFFFFF" />
            <rect y="13.8" width="20" height="1.15" fill="#B22234" />
            {/* Blue Canton */}
            <rect width="8" height="6.9" fill="#3C3B6E" />
            {/* Stars (simplified - small white dots) */}
            <circle cx="1.5" cy="1.5" r="0.3" fill="#FFFFFF" />
            <circle cx="3" cy="1.5" r="0.3" fill="#FFFFFF" />
            <circle cx="4.5" cy="1.5" r="0.3" fill="#FFFFFF" />
            <circle cx="6" cy="1.5" r="0.3" fill="#FFFFFF" />
            <circle cx="1.5" cy="2.8" r="0.3" fill="#FFFFFF" />
            <circle cx="3" cy="2.8" r="0.3" fill="#FFFFFF" />
            <circle cx="4.5" cy="2.8" r="0.3" fill="#FFFFFF" />
            <circle cx="6" cy="2.8" r="0.3" fill="#FFFFFF" />
            <circle cx="1.5" cy="4.1" r="0.3" fill="#FFFFFF" />
            <circle cx="3" cy="4.1" r="0.3" fill="#FFFFFF" />
            <circle cx="4.5" cy="4.1" r="0.3" fill="#FFFFFF" />
            <circle cx="6" cy="4.1" r="0.3" fill="#FFFFFF" />
            <circle cx="1.5" cy="5.4" r="0.3" fill="#FFFFFF" />
            <circle cx="3" cy="5.4" r="0.3" fill="#FFFFFF" />
            <circle cx="4.5" cy="5.4" r="0.3" fill="#FFFFFF" />
            <circle cx="6" cy="5.4" r="0.3" fill="#FFFFFF" />
          </svg>
        </div>
        <ChevronDown className="w-4 h-4 text-white/70" />
      </button>

      {/* Language Dropdown */}
      {isLanguageMenuOpen && (
        <div className="absolute right-0 top-full mt-2 w-[120px] md:w-[180px] rounded-xl bg-[#111319]/95 backdrop-blur border border-white/10 shadow-xl z-50">
          <div className="p-2">
            <button
              onClick={() => {
                setIsLanguageMenuOpen(false);
                // Add language change logic here
              }}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors text-left"
            >
              <div className="w-5 h-4 relative shrink-0">
                <svg
                  width="20"
                  height="15"
                  viewBox="0 0 20 15"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect width="20" height="1.15" fill="#B22234" />
                  <rect y="1.15" width="20" height="1.15" fill="#FFFFFF" />
                  <rect y="2.3" width="20" height="1.15" fill="#B22234" />
                  <rect y="3.45" width="20" height="1.15" fill="#FFFFFF" />
                  <rect y="4.6" width="20" height="1.15" fill="#B22234" />
                  <rect y="5.75" width="20" height="1.15" fill="#FFFFFF" />
                  <rect y="6.9" width="20" height="1.15" fill="#B22234" />
                  <rect y="8.05" width="20" height="1.15" fill="#FFFFFF" />
                  <rect y="9.2" width="20" height="1.15" fill="#B22234" />
                  <rect y="10.35" width="20" height="1.15" fill="#FFFFFF" />
                  <rect y="11.5" width="20" height="1.15" fill="#B22234" />
                  <rect y="12.65" width="20" height="1.15" fill="#FFFFFF" />
                  <rect y="13.8" width="20" height="1.15" fill="#B22234" />
                  <rect width="8" height="6.9" fill="#3C3B6E" />
                </svg>
              </div>
              <span className="text-white/80 text-sm font-medium">English</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
