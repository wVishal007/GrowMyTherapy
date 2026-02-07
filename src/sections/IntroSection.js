import React from "react";
import Picture from '../../public/images/dr.png'
import Image from "next/image";

export default function Intro() {
  return (
    <section className="bg-[#eeeae2] w-full relative overflow-hidden py-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 min-h-[80vh] items-center px-6 md:px-12 gap-16">
        
        <div className="order-2 md:order-1">
          <span className="text-[#6b704c] uppercase tracking-[0.3em] text-xs font-bold mb-6 block">
            Meet Your Therapist
          </span>
          
          <h1 className="font-serif text-5xl md:text-7xl text-[#1a2e1a] mb-8 leading-tight">
            Hi, I’m <br />
            <span className="italic">Dr. Maya Reynolds.</span>
          </h1>

          <div className="space-y-6 max-w-xl text-[#3f5140] text-lg leading-relaxed mb-12">
            <p>
              I’m a licensed clinical psychologist based in Santa Monica, California, 
              offering therapy for adults who feel overwhelmed by anxiety, stress, 
              or the lingering effects of past experiences.
            </p>
            <p>
              I take a warm, collaborative, and grounded approach. My goal is not 
              just symptom relief, but helping you develop insight, resilience, 
              and a stronger relationship with yourself over time.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <button className="bg-[#1a2e1a] text-white px-10 py-4 text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#2d4a2d] transition-all duration-300">
              Schedule a Consultation
            </button>
            <button className="border border-[#1a2e1a] text-[#1a2e1a] px-10 py-4 text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#1a2e1a] hover:text-[#eeeae2] transition-all duration-300">
              View My Approach
            </button>
          </div>
        </div>

        <div className="order-1 md:order-2 relative flex justify-center items-center">
          <div className="relative z-10 w-full max-w-[450px]">
            <img
              src="/images/dr.png"
              alt="Dr. Maya Reynolds"
              className="rounded-t-full w-full aspect-[3/4] object-cover shadow-2xl grayscale hover:grayscale-0 transition-all duration-1000"
            />
            
            <div className="absolute -bottom-10 -left-10 w-40 h-40 md:w-56 md:h-56 rounded-full overflow-hidden border-[12px] border-[#eeeae2] shadow-xl z-20">
              <img
                src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=400&auto=format&fit=crop&q=80"
                alt="Therapeutic details"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-[#1a2e1a]/5 rounded-full -z-10 animate-pulse"></div>
        </div>

      </div>
    </section>
  );
}