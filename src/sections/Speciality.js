"use client";
import React from "react";
import { motion } from "framer-motion";

const specialties = [
  {
    title: "Anxiety & Panic",
    text: "Support for those who feel 'functional' on the outside while quietly struggling with constant worry, tension, or a sense of always bracing for the worst.",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600&auto=format&fit=crop&q=80",
  },
  {
    title: "Trauma & EMDR",
    text: "Paced, careful work focusing on safety and stabilization for those navigating the impact of earlier life experiences or single-incident trauma.",
    image: "https://images.unsplash.com/photo-1520975916090-3105956dac38?w=600&auto=format&fit=crop&q=80",
  },
  {
    title: "Burnout & Perfectionism",
    text: "Helping entrepreneurs, creatives, and professionals reconnect with themselves after years of pushing through high internal pressure and chronic stress.",
    image: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=600&auto=format&fit=crop&q=80",
  },
];

// 1. Move variants outside the component to prevent re-renders
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15, // Smooth sequential entry
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: "easeOut" } 
  },
};

const Specialties = () => {
  return (
    <section className="bg-[#fdfcfb] py-24 px-6 overflow-hidden">
      <motion.div 
        className="max-w-7xl mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }} // Trigger early to avoid the "jump"
        variants={containerVariants}
      >
        <div className="text-center mb-16">
          <span className="text-[#6b704c] uppercase tracking-[0.3em] text-xs font-bold mb-4 block">
            Specializations
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-[#1a2e1a]">
            Areas of Focus
          </h2>
          <div className="w-20 h-px bg-[#6b704c] mx-auto mt-8 opacity-30"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {specialties.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group flex flex-col items-center text-center p-10 bg-[#f9f6f1] hover:bg-[#e9e4dc] transition-colors duration-500 rounded-sm"
              style={{ transformZ: 0 }} // Forces hardware acceleration
            >
              <div className="relative mb-10">
                {/* Optimized Hover Ring: Animate scale and opacity only */}
                <div className="absolute inset-0 border border-[#6b704c] rounded-full -m-2 opacity-0 group-hover:opacity-100 transition-all duration-500 scale-95 group-hover:scale-100" />
                
                <div className="rounded-full w-48 h-48 overflow-hidden shadow-sm">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-48 h-48 object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                    loading="lazy"
                  />
                </div>
              </div>

              <h3 className="text-2xl font-serif text-[#1a2e1a] mb-4">
                {item.title}
              </h3>

              <p className="text-[#4b5d4b] leading-relaxed text-sm md:text-base">
                {item.text}
              </p>
              
              <div className="mt-8 h-px w-8 bg-[#1a2e1a] opacity-20 group-hover:w-16 transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Specialties;