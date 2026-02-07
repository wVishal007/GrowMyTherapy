import React from 'react';
import Link from 'next/link';

const LastSection = () => {
  return (
    <div className="font-sans text-[#1a2e1a] bg-[#fdfcfb]">
      {/* Final CTA Section - Softened Colors */}
      <section className="bg-[#6b704c] py-28 px-6 text-center text-white relative overflow-hidden">
        {/* Subtle decorative element */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-20 bg-white/20"></div>
        
        <div className="max-w-3xl mx-auto relative z-10">
          <span className="text-xs uppercase tracking-[0.4em] font-bold mb-6 block opacity-80">
            Path to Wellness
          </span>
          <h2 className="text-4xl md:text-6xl font-serif mb-8 italic">
            Start your healing journey.
          </h2>
          <p className="text-lg md:text-xl font-light leading-relaxed mb-12 opacity-90 max-w-2xl mx-auto">
            Ready to take the first step towards a calmer, more grounded version of yourself? 
            I am currently accepting new clients in Santa Monica and via telehealth.
          </p>
          <Link 
            href="/contact" 
            className="inline-block border border-white px-12 py-4 text-xs tracking-[0.3em] uppercase hover:bg-white hover:text-[#6b704c] transition-all duration-500 rounded-sm"
          >
            Request a Consultation
          </Link>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="bg-[#f9f6f1] pt-24 pb-12 px-8 md:px-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-8">
          
          {/* Brand & Address (5 cols) */}
          <div className="md:col-span-5 space-y-6">
            <h3 className="text-2xl md:text-3xl font-serif text-[#1a2e1a]">
              Maya Reynolds, <span className="italic opacity-70">PsyD</span>
            </h3>
            <div className="space-y-1">
              <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#6b704c]">
                Licensed Clinical Psychologist
              </p>
              <p className="text-xs text-stone-400">California License #PSY000000</p>
            </div>
            <div className="text-stone-500 not-italic text-sm leading-relaxed max-w-xs">
              Located in the heart of Santa Monica. Dedicated to providing 
              trauma-informed, evidence-based care for high-achieving adults.
            </div>
          </div>

          {/* Details (3 cols) */}
          <div className="md:col-span-3 space-y-6">
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-[#1a2e1a]">Location</h4>
            <div className="text-sm text-stone-500 leading-6">
              123th Street 45 W,<br />
              Santa Monica, CA 90401
            </div>
            <div className="pt-2">
              <a href="mailto:office@drmayareynolds.com" className="text-sm border-b border-stone-200 hover:border-[#6b704c] transition-colors pb-1">
                office@drmayareynolds.com
              </a>
            </div>
          </div>

          {/* Navigation (4 cols) */}
          <div className="md:col-span-4 md:text-right space-y-6">
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-[#1a2e1a]">Navigate</h4>
            <nav className="flex flex-col space-y-3 text-sm text-stone-500">
              <Link href="/" className="hover:text-[#6b704c] transition-colors">Home</Link>
              <Link href="/about" className="hover:text-[#6b704c] transition-colors">About My Practice</Link>
              {/* <Link href="/services" className="hover:text-[#6b704c] transition-colors">Clinical Services</Link> */}
              <Link href="/contact" className="hover:text-[#6b704c] transition-colors">Contact & Booking</Link>
            </nav>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-stone-200/60 flex flex-col md:row justify-between items-center gap-6">
          <div className="flex gap-8 text-[9px] uppercase tracking-[0.2em] text-stone-400">
             <Link href="/privacy" className="hover:text-stone-600">Privacy Policy</Link>
             <Link href="/terms" className="hover:text-stone-600">Disclaimer</Link>
          </div>
          
          <div className="text-[9px] uppercase tracking-[0.2em] text-stone-300 text-center md:text-right">
            <p>© 2024 Dr. Maya Reynolds. Site by Lilac Studio.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LastSection;