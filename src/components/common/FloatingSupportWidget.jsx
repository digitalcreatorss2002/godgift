import React, { useState } from 'react';
import { Headphones, X, ChevronDown } from 'lucide-react';

function InstagramIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
    </svg>
  );
}

export default function FloatingSupportWidget() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div 
      className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-40 flex flex-col items-end font-sans"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      
      {/* Floating Menu Card */}
      {isOpen && (
        <div className="mb-3 w-64 bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-200">
          
          {/* Card Header with Close button */}
          <div className="flex items-center justify-between px-3.5 py-2.5 bg-stone-50 border-b border-stone-100">
            <span className="text-[11px] font-bold text-stone-700 uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-pink-500 animate-pulse"></span>
              Connect With Us
            </span>
            <button
              onClick={() => setIsOpen(false)}
              className="text-stone-400 hover:text-stone-700 p-0.5 rounded-md hover:bg-stone-200/60 transition-colors cursor-pointer"
              aria-label="Close menu"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Instagram Action Link Only */}
          <div className="p-2 text-xs">
            <a
              href="https://linktr.ee/godgiftarts"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-stone-700 hover:text-pink-600 hover:bg-pink-50/50 transition-colors group"
            >
              <div className="w-8 h-8 rounded-lg bg-pink-50 text-pink-600 flex items-center justify-center group-hover:scale-105 transition-transform shrink-0">
                <InstagramIcon className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-stone-900 group-hover:text-pink-600 transition-colors">
                  Connect on Instagram
                </span>
                <span className="text-[10px] text-stone-500">
                  Follow &amp; DM us for support
                </span>
              </div>
            </a>
          </div>
        </div>
      )}

      {/* Floating Headset Trigger Button */}
      <button
        onClick={() => setIsOpen(prev => !prev)}
        aria-label="Toggle support contact"
        className="w-13 h-13 rounded-full bg-amber-800 hover:bg-amber-900 text-white shadow-xl hover:shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 border-2 border-white relative cursor-pointer"
      >
        {isOpen ? (
          <ChevronDown className="w-6 h-6 transition-transform" />
        ) : (
          <>
            <Headphones className="w-6 h-6" />
            <span className="absolute top-1 right-1 w-3 h-3 bg-rose-500 rounded-full border-2 border-white"></span>
          </>
        )}
      </button>

    </div>
  );
}
