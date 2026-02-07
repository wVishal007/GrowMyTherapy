"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Specialties', href: '/specialties' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header className="fixed top-0 w-full z-50 bg-[#fdfcfb] text-[#1a2e1a] px-6 md:px-20 py-6 border-b border-stone-100">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* Logo / Name Area */}
        <a href="/" className="z-50 relative">
          <div className="flex flex-col">
            <span className="text-xl md:text-2xl font-serif tracking-tight leading-none">
              Maya Reynolds, <span className="italic text-lg md:text-xl">PsyD</span>
            </span>
            <span className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] mt-1 text-stone-500">
              Licensed Clinical Psychologist
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex gap-10 items-center">
          {navLinks.map((link) => (
            <a 
              key={link.name}
              href={link.href} 
              className="text-[11px] uppercase tracking-[0.2em] hover:text-[#6b704c] transition-colors"
            >
              {link.name}
            </a>
          ))}
          <button className="bg-[#1a2e1a] text-white px-6 py-2.5 text-[10px] uppercase tracking-[0.2em] rounded-sm hover:bg-[#6b704c] transition-all duration-500">
            Book Now
          </button>
        </nav>

        {/* Mobile Hamburger Button */}
        <button 
          className="lg:hidden z-50 relative flex flex-col gap-1.5 p-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          <motion.span 
            animate={isOpen ? { rotate: 45, y: 7.5 } : { rotate: 0, y: 0 }}
            className="w-6 h-[1.5px] bg-[#1a2e1a] block"
          />
          <motion.span 
            animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
            className="w-6 h-[1.5px] bg-[#1a2e1a] block"
          />
          <motion.span 
            animate={isOpen ? { rotate: -45, y: -7.5 } : { rotate: 0, y: 0 }}
            className="w-6 h-[1.5px] bg-[#1a2e1a] block"
          />
        </button>

        {/* Mobile Menu Overlay - Fully Opaque */}
        <AnimatePresence mode="wait">
          {isOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-0 bg-[#fdfcfb] z-40 flex flex-col items-center justify-center lg:hidden"
            >
              <nav className="flex flex-col gap-8 text-center">
                {navLinks.map((link, i) => (
                  <motion.a
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 + 0.2 }}
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-3xl font-serif text-[#1a2e1a] hover:italic transition-all"
                  >
                    {link.name}
                  </motion.a>
                ))}
                <motion.button 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="mt-6 bg-[#1a2e1a] text-white px-10 py-4 text-xs uppercase tracking-[0.2em] rounded-sm"
                >
                  Request Consultation
                </motion.button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Header;