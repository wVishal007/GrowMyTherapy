import React from 'react';

const BlogHero = () => {
  return (
    <section className="bg-[#FDFCF8] py-20 px-6 md:px-20">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 md:gap-24">
        
        {/* Arched Image Container */}
        <div className="w-full md:w-1/2 flex justify-center md:justify-end">
          <div className="relative w-full max-w-md aspect-[4/5] overflow-hidden rounded-t-full shadow-sm">
            <img 
              src="https://images.unsplash.com/photo-1567225557594-88d73e55f2cb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" // Replace with your Office Image URL
              alt="Dr. Maya Reynolds Santa Monica Office" 
              className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>

        {/* Text Content */}
        <div className="w-full md:w-1/2 space-y-6">
          <h2 className="text-4xl md:text-5xl font-serif text-[#3F4238] leading-tight">
            Insights on <br />
            <span className="italic font-light">Healing & Resilience</span>
          </h2>
          
          <div className="space-y-4 text-slate-600 leading-relaxed text-lg font-light max-w-lg">
            <p>
              A collection of reflections on navigating anxiety, burnout, and 
              the physiological impact of trauma.
            </p>
            <p>
              My goal is to provide practical tools and depth-oriented 
              perspectives for the high-achieving, thoughtful individual.
            </p>
          </div>

          <div className="pt-4">
            <p className="font-medium text-[#6B705C] tracking-wide mb-4">
              I’m glad you’re here.
            </p>
            <button className="text-sm uppercase tracking-[0.2em] border-b border-[#6B705C] pb-1 hover:text-[#3F4238] hover:border-[#3F4238] transition-all">
              Explore the Journal &rarr;
            </button>
          </div>
        </div>0

      </div>
    </section>
  );
};

export default BlogHero;