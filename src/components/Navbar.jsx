'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      {/* Drawer Overlay */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-[60] backdrop-blur-sm transition-opacity"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      {/* Slide-out Menu */}
      <div className={`fixed top-0 right-0 h-full w-64 md:w-80 bg-white shadow-2xl z-[70] transform transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6 flex flex-col h-full">
          <button onClick={() => setIsMenuOpen(false)} className="self-end text-gray-500 hover:text-[#7A1C24] mb-8">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
          
          <nav className="flex flex-col gap-6 text-sm font-medium tracking-wide">
            <Link href="/admin/login" className="hover:text-[#7A1C24] transition-colors border-b border-[#E8DEC8] pb-4">
              STAFF LOGIN (ADMIN)
            </Link>
          </nav>
        </div>
      </div>

      {/* Header Bar */}
      <header className="sticky top-0 z-40 bg-[#FDFBF7]/90 backdrop-blur-md border-b border-[#E8DEC8] pt-6 pb-4 px-4 md:px-8">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="w-8"></div>
          
          {/* Clickable Brand Name in Text Form */}
          <Link href="/" className="flex flex-col items-center cursor-pointer transition-transform hover:scale-[1.02]">
            <h1 className="text-2xl md:text-3xl font-serif text-[#7A1C24] tracking-wide mb-1">MAMTA BOUTIQUE</h1>
            <p className="text-[10px] tracking-[0.3em] text-[#B58E4C]">CATALOGUE</p>
          </Link>

          <button onClick={() => setIsMenuOpen(true)} className="w-8 text-[#3A3A3A] hover:text-[#7A1C24] transition-colors">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 6h16M4 12h16M4 18h16"></path></svg>
          </button>
        </div>
      </header>
    </>
  );
}
