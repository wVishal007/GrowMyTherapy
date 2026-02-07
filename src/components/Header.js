import React from 'react';

const Header = () => {
  return (
    <header className="relative w-full bg-[#fdfcfb] text-[#1a2e1a] px-8 md:px-20 py-8 border-b border-stone-100">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo / Name Area */}
   <a href="/">
         <div className="flex flex-col">
          <span className="text-2xl md:text-3xl font-serif tracking-tight leading-none">
            Maya Reynolds, <span className="italic text-xl">PsyD</span>
          </span>
          <span className="text-[10px] uppercase tracking-[0.2em] mt-1 text-stone-500">
            Licensed Clinical Psychologist
          </span>
        </div>
   </a>

        {/* Navigation */}
        <nav className="flex gap-8 md:gap-12 items-center">
          <a href="/blog" className="text-sm uppercase tracking-widest hover:text-stone-500 transition-colors">
            Blog
          </a>
          <a href="/contact" className="text-sm uppercase tracking-widest hover:text-stone-500 transition-colors">
            Contact
          </a>
          {/* Added a CTA to match the booking redesign */}
          <button className="hidden sm:block bg-[#1a2e1a] text-white px-5 py-2 text-xs uppercase tracking-widest rounded-sm hover:bg-[#2d4a2d] transition-all">
            Book
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;