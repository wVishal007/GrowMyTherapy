import React from "react";

const SupportSection = () => {
  return (
    <section className="relative w-full overflow-hidden bg-[#fdfcfb]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 min-h-[90vh]">
        
        <div className="relative h-64 md:h-full group overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1604881991720-f91add269bed?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8dGhlcmFweXxlbnwwfHwwfHx8MA%3D%3D"
            alt="Compassionate support"
            className="w-full h-full object-cover grayscale-[20%] group-hover:scale-105 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-[#1a2e1a]/5 mix-blend-multiply"></div>
        </div>

        <div className="flex flex-col justify-center px-8 md:px-20 py-24 bg-[#f9f6f1]">
          <span className="text-[#6b704c] uppercase tracking-[0.3em] text-xs font-bold mb-6 block">
            Compassionate Care
          </span>
          
          <h2 className="font-serif text-4xl md:text-6xl text-[#1a2e1a] mb-10 leading-[1.15]">
            You don’t have to <br /> 
            carry this <span className="italic">alone</span>.
          </h2>

          <p className="mb-8 text-[#4b5d4b] text-lg leading-relaxed border-l-2 border-[#6b704c]/30 pl-6">
            Many high-achieving individuals feel "functional" while quietly struggling with constant worry, 
            tension, or difficulty sleeping. Support is available if you are navigating:
          </p>

          <ul className="grid grid-cols-1 gap-4 text-[#2d332d] mb-12">
            {[
              "Constant worry or tension in your body",
              "Persistent burnout or professional exhaustion",
              "Feeling 'on edge' or bracing for the worst",
              "Navigating complex or lingering past experiences",
              "Difficulty feeling regulated in daily life"
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 group">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#6b704c] shrink-0 group-hover:scale-150 transition-transform"></span>
                <span className="text-base md:text-lg">{item}</span>
              </li>
            ))}
          </ul>

          <div className="bg-[#1a2e1a] p-8 md:p-10 rounded-sm shadow-xl">
            <p className="text-stone-100 leading-relaxed text-lg italic">
              "My goal is to help you feel more regulated, resilient, and supported 
              through a grounded, evidence-based approach to healing."
            </p>
            <div className="mt-6 flex items-center gap-4">
              <div className="h-px w-12 bg-stone-400"></div>
              <span className="text-white text-sm uppercase tracking-widest font-semibold">
                Dr. Maya Reynolds
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default SupportSection;