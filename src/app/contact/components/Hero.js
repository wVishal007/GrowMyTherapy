import React from 'react';

const ContactHero = () => {
  return (
    <section className="bg-[#FDFCF8] pt-32 pb-20 px-6 md:px-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 md:gap-24">
        
        {/* 1. The Signature Arched Image (Visual Anchor) */}
        <div className="w-full md:w-1/2 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[450px] aspect-[4/5] overflow-hidden rounded-t-full shadow-sm group">
            <img 
              src="https://images.unsplash.com/photo-1477332552946-cfb384aeaf1c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fG1lbnRhbCUyMGhlYWx0aHxlbnwwfHwwfHx8MA%3D%3D"
              alt="Dr. Maya Reynolds Practice" 
              className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-[2000ms] ease-out"
            />
            <div className="absolute inset-0 bg-[#3F4238]/5 group-hover:bg-transparent transition-colors duration-700"></div>
          </div>
        </div>

        {/* 2. Editorial Text Content - UPDATED FOR DR. MAYA REYNOLDS */}
        <div className="w-full md:w-1/2 space-y-8">
          <div className="space-y-4">
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#6B705C] font-bold block">
              Santa Monica, California
            </span>
            <h1 className="text-5xl md:text-7xl font-serif text-[#3F4238] leading-[1.1]">
              Start Your <span className="italic font-light">Healing</span> <br /> Journey
            </h1>
          </div>
          
          <div className="max-w-lg space-y-6">
            <p className="text-lg md:text-xl text-slate-600 font-light leading-relaxed">
              Dr. Maya Reynolds offers a grounded, trauma-informed space for high-achieving adults 
              navigating anxiety, burnout, and life transitions. 
            </p>

            <div className="space-y-2">
               <p className="text-[#3F4238] font-medium text-sm uppercase tracking-widest">
                Support is available via:
              </p>
              <ul className="text-slate-600 text-base space-y-1">
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-[#6B705C] rounded-full"></span>
                  In-Person Sessions in Santa Monica
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-[#6B705C] rounded-full"></span>
                  Secure Telehealth across California
                </li>
              </ul>
            </div>
            
            <p className="text-[#6B705C] font-serif italic text-lg pt-2">
              "You don't have to carry this alone."
            </p>
          </div>

          <div className="pt-4 flex items-center gap-6">
            <div className="h-px w-12 bg-[#6B705C]"></div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#3F4238] font-medium">
              Request a consultation below
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ContactHero;