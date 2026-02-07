"use client";
import React, { useState } from "react";

const faqData = [
  {
    question: "Do you take insurance?",
    answer: "I am an out-of-network provider and do not directly accept insurance. However, I can provide a monthly superbill that you may submit to your insurance company for potential out-of-network reimbursement."
  },
  {
    question: "What are your rates?",
    answer: "Please contact me directly for my current fee schedule. Rates vary depending on the type and length of the session (e.g., initial consultation vs. ongoing therapy)."
  },
  {
    question: "Where is your office located?",
    answer: "My office is located at 123th Street 45 W, Santa Monica, CA 90401. I also offer secure, HIPAA-compliant telehealth sessions for clients throughout California."
  },
  {
    question: "Do you have any openings?",
    answer: "Availability varies. I encourage you to reach out for a brief consultation to discuss your needs and see if my current schedule aligns with your availability."
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="bg-[#f6f2eb] px-6 md:px-24 py-24">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-start">
        
        <div className="relative sticky top-24">
          <img
            src="https://images.unsplash.com/photo-1584589167171-541ce45f1eea?w=800&auto=format&fit=crop&q=80"
            alt="Dr. Maya Reynolds Office Decor"
            className="rounded-t-full w-full h-[600px] object-cover shadow-xl grayscale-[30%] hover:grayscale-0 transition-all duration-700"
          />
          <div className="absolute -bottom-6 -left-6 bg-[#6b704c] text-white p-6 rounded-sm hidden lg:block">
            <p className="text-xs uppercase tracking-widest font-bold">In-Person & Telehealth</p>
          </div>
        </div>

        <div>
          <span className="text-[#6b704c] uppercase tracking-[0.3em] text-xs font-bold mb-4 block">
            Common Questions
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-[#1a2e1a] mb-12">
            FAQs
          </h2>

          <div className="space-y-4">
            {faqData.map((item, index) => (
              <div 
                key={index} 
                className={`transition-all duration-300 border border-[#1a2e1a]/20 ${openIndex === index ? 'bg-[#eeeae2] p-6' : 'bg-transparent px-6 py-4'}`}
              >
                <button 
                  onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                  className="w-full flex items-center justify-between text-left group"
                >
                  <h3 className={`text-lg font-serif transition-colors ${openIndex === index ? 'text-[#1a2e1a]' : 'text-[#4b5d4b] group-hover:text-[#1a2e1a]'}`}>
                    {item.question}
                  </h3>
                  <span className="text-2xl text-[#1a2e1a] font-light">
                    {openIndex === index ? "—" : "+"}
                  </span>
                </button>
                
                {openIndex === index && (
                  <div className="mt-4 text-[#4b5d4b] leading-relaxed animate-fadeIn">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 border-l-4 border-[#6b704c] bg-[#eeeae2]/50">
            <p className="text-[#1a2e1a] font-serif italic text-lg">
              "I believe therapy works best when clients feel respected, understood, and actively involved in the process."
            </p>
            <p className="mt-4 text-xs uppercase tracking-widest font-bold text-[#6b704c]">
              — Dr. Maya Reynolds, PsyD
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}