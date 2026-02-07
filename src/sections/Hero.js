import React from "react";

const Hero = () => {
  return (
    <section className="relative w-full min-h-screen flex items-center bg-[#fdfcfb] pt-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-center">
        
        <div className="order-2 md:order-1 flex justify-center md:justify-start">
          <div className="relative">
            <img
              src="https://plus.unsplash.com/premium_photo-1665990294064-d601f29f2fca?w=600&auto=format&fit=crop&q=60"
              alt="Dr. Maya Reynolds Office"
              className="rounded-t-full object-cover w-[300px] h-[450px] md:w-[450px] md:h-[600px] shadow-2xl"
            />
            <div className="absolute -bottom-6 -right-6 hidden lg:block bg-[#6b704c] text-white p-8 rounded-sm">
              <p className="text-sm uppercase tracking-[0.2em] font-medium">Licensed Clinical Psychologist</p>
              <p className="text-xs mt-2 opacity-80">Santa Monica, CA</p>
            </div>
          </div>
        </div>

        <div className="order-1 md:order-2 text-left">
          <span className="text-[#6b704c] uppercase tracking-[0.3em] text-xs font-bold mb-4 block">
            Dr. Maya Reynolds, PsyD
          </span>
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-[#1a2e1a] leading-[1.1]">
            Live with more <br /> 
            <span className="italic">ease</span> & clarity
          </h1>

          <p className="mt-8 text-[#4b5d4b] text-lg max-w-md leading-relaxed">
            Specialized therapy for high-achieving adults navigating anxiety, 
            burnout, and trauma in a quiet, grounded Santa Monica space.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row gap-5">
            <button className="bg-[#1a2e1a] text-white px-10 py-4 text-sm uppercase tracking-widest hover:bg-[#2d4a2d] transition-all shadow-lg">
              Book a Consultation
            </button>
            <button className="border border-[#1a2e1a] text-[#1a2e1a] px-10 py-4 text-sm uppercase tracking-widest hover:bg-stone-50 transition-all">
              Learn More
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;