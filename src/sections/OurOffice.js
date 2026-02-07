"use client";
import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const OurOffice = () => {
  return (
    <section className="bg-[#f9f6f1] py-24 px-6 md:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* Left Side: Dual-Image Composition */}
          <div className="relative">
            {/* Main Arch Image - Represents the primary office space */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="rounded-t-full overflow-hidden aspect-[4/5] w-full max-w-[420px] shadow-xl z-10 relative"
            >
              <img 
                src="/images/office1.jpeg" 
                alt="Main Consultation Space in Santa Monica" 
                className="w-full h-full object-cover grayscale-[10%] hover:grayscale-0 transition-all duration-1000"
              />
            </motion.div>
            
            {/* Secondary Floating Image - Represents detail and comfort */}
            <motion.div 
              initial={{ scale: 0.8, opacity: 0, x: 50 }}
              whileInView={{ scale: 1, opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.9, ease: "easeOut" }}
              className="absolute -bottom-12 -right-4 md:-right-10 w-3/5 aspect-square rounded-full border-[10px] border-[#f9f6f1] overflow-hidden shadow-2xl z-20"
            >
              <img 
                src="/images/office2.jpeg" 
                alt="Office calming details" 
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Subtle background organic shape for texture */}
            <div className="absolute -top-10 -left-10 w-72 h-72 bg-[#6b704c]/5 rounded-full blur-3xl -z-10"></div>
          </div>

          {/* Right Side: Content & Location Details */}
          <div className="space-y-10">
            <div className="space-y-4">
              <span className="text-[#6b704c] uppercase tracking-[0.3em] text-xs font-bold block">
                The Environment
              </span>
              <h2 className="text-4xl md:text-5xl font-serif text-[#1a2e1a] leading-tight">
                A Calm Space for <br /> <span className="italic">Regulating Your Mind</span>
              </h2>
            </div>

            <div className="space-y-6 text-[#4b5d4b] text-lg leading-relaxed max-w-xl">
              <p>
                My Santa Monica practice is more than just an office—it is a carefully curated 
                environment designed to support your nervous system. I believe that healing 
                happens best when you feel physically safe and emotionally held.
              </p>
              <p>
                From the soft natural light to the intentional minimalism, every element is chosen 
                to reduce sensory overwhelm. Whether we meet for in-person sessions or via 
                hybrid care, this space serves as a dedicated sanctuary for your journey.
              </p>
            </div>

            {/* Location & Availability Card */}
            <div className="bg-white/40 backdrop-blur-md p-8 rounded-sm border border-[#6b704c]/10 shadow-sm">
              <div className="flex flex-col md:flex-row gap-10">
                <div className="flex-1 space-y-3">
                  <h4 className="text-[10px] uppercase tracking-widest font-bold text-[#1a2e1a]">Location Details</h4>
                  <p className="text-sm text-stone-500 leading-relaxed">
                    123th Street 45 W,<br />
                    Santa Monica, CA 90401
                  </p>
                </div>
                <div className="flex-1 space-y-3">
                  <h4 className="text-[10px] uppercase tracking-widest font-bold text-[#1a2e1a]">Session Types</h4>
                  <ul className="text-sm text-stone-500 space-y-1">
                    <li>• Individual In-Person</li>
                    <li>• HIPAA-Secure Telehealth</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#1a2e1a] border-b border-[#1a2e1a] pb-2 hover:text-[#6b704c] hover:border-[#6b704c] transition-all duration-300">
                Get Directions &rarr;
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default OurOffice;