import React from "react";

const LifeSection = () => {
  return (
    <section className="bg-[#e9e4dc] py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        <div className="order-2 md:order-1">
          <span className="text-[#6b704c] uppercase tracking-[0.2em] text-xs font-bold mb-4 block">
            The Approach
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-[#1a2e1a] mb-8 leading-tight">
            Live with more balance <br /> and intention.
          </h2>

          <div className="space-y-6 text-[#4b5d4b] text-lg leading-relaxed max-w-lg">
            <p>
              I take a warm, collaborative, and grounded approach to therapy, 
              integrating evidence-based methods such as CBT, EMDR, and 
              mindfulness-based practices.
            </p>

            <p>
              Whether you are navigating professional burnout or single-incident 
              trauma, sessions are structured to feel supportive while leaving 
              space for reflection and depth.
            </p>
          </div>

          <button className="mt-12 group flex items-center gap-3 border border-[#1a2e1a] px-8 py-4 uppercase tracking-widest text-xs font-bold text-[#1a2e1a] hover:bg-[#1a2e1a] hover:text-white transition-all duration-300">
            About My Practice
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </button>
        </div>

        <div className="order-1 md:order-2 relative">
          <div className="aspect-[4/5] overflow-hidden rounded-sm shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=900&auto=format&fit=crop&q=80"
              alt="Calm reflective space"
              className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="absolute -z-10 -top-6 -right-6 w-full h-full border border-[#6b704c]/20" />
        </div>
        
      </div>
    </section>
  );
};

export default LifeSection;